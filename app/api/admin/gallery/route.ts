import { del, put } from "@vercel/blob";
import { NextRequest, NextResponse } from "next/server";
import { hasAdminSession } from "@/lib/admin-auth";
import { isKnownService, readServiceGallery, writeServiceGallery } from "@/lib/service-gallery";

export const runtime = "nodejs";
export const maxDuration = 30;
const maxImageSize = 10 * 1024 * 1024;
const imageTypes: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  try {
    const originHost = new URL(origin).host.toLowerCase();
    const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim().toLowerCase();
    const requestHost = forwardedHost || request.headers.get("host")?.toLowerCase();
    if (requestHost && originHost === requestHost) return true;

    return request.headers.get("sec-fetch-site") === "same-origin";
  } catch {
    return false;
  }
}

export async function GET() {
  return NextResponse.json(await readServiceGallery(), {
    headers: { "Cache-Control": "public, max-age=60, stale-while-revalidate=300" },
  });
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Niedozwolone źródło żądania." }, { status: 403 });
  if (!(await hasAdminSession())) return NextResponse.json({ error: "Brak autoryzacji." }, { status: 401 });

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Nieprawidłowe dane zdjęcia." }, { status: 400 });
  }

  const serviceKey = formData.get("serviceKey");
  const file = formData.get("file");
  if (typeof serviceKey !== "string" || !isKnownService(serviceKey)) {
    return NextResponse.json({ error: "Nieznana usługa." }, { status: 400 });
  }
  if (!(file instanceof File) || !imageTypes[file.type] || file.size === 0 || file.size > maxImageSize) {
    return NextResponse.json({ error: "Wybierz plik JPG, PNG, WebP lub AVIF o rozmiarze do 10 MB." }, { status: 400 });
  }

  try {
    const gallery = await readServiceGallery();
    const extension = imageTypes[file.type];
    const blob = await put(`salon-gallery/photos/${crypto.randomUUID()}.${extension}`, file, {
      access: "private",
      addRandomSuffix: false,
      contentType: file.type,
      cacheControlMaxAge: 60 * 60 * 24 * 30,
    });
    const image = {
      pathname: blob.pathname,
      url: `/api/gallery?pathname=${encodeURIComponent(blob.pathname)}`,
      uploadedAt: new Date().toISOString(),
    };
    gallery[serviceKey] = [...(gallery[serviceKey] ?? []), image];
    await writeServiceGallery(gallery);
    return NextResponse.json({ image }, { status: 201 });
  } catch (error) {
    console.error("Unable to upload service image", error);
    return NextResponse.json({ error: "Nie udało się zapisać zdjęcia. Spróbuj ponownie." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Niedozwolone źródło żądania." }, { status: 403 });
  if (!(await hasAdminSession())) return NextResponse.json({ error: "Brak autoryzacji." }, { status: 401 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Nieprawidłowe żądanie." }, { status: 400 });
  }
  const serviceKey = body && typeof body === "object" && "serviceKey" in body && typeof body.serviceKey === "string" ? body.serviceKey : "";
  const pathname = body && typeof body === "object" && "pathname" in body && typeof body.pathname === "string" ? body.pathname : "";
  if (!isKnownService(serviceKey) || !pathname.startsWith("salon-gallery/photos/")) {
    return NextResponse.json({ error: "Nieprawidłowe zdjęcie." }, { status: 400 });
  }

  try {
    let gallery = await readServiceGallery();
    let images = gallery[serviceKey] ?? [];
    let image = images.find((item) => item.pathname === pathname);
    for (const delayMs of [100, 250]) {
      if (image) break;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
      gallery = await readServiceGallery();
      images = gallery[serviceKey] ?? [];
      image = images.find((item) => item.pathname === pathname);
    }
    if (!image) return NextResponse.json({ error: "Nie znaleziono zdjęcia." }, { status: 404 });
    await del(image.pathname);
    gallery[serviceKey] = images.filter((item) => item.pathname !== pathname);
    await writeServiceGallery(gallery);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Unable to delete service image", error);
    return NextResponse.json({ error: "Nie udało się usunąć zdjęcia." }, { status: 500 });
  }
}
