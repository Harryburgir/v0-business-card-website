import { del } from "@vercel/blob";
import { NextRequest, NextResponse } from "next/server";
import { hasAdminSession } from "@/lib/admin-auth";
import type { SalonService } from "@/lib/salon-services";
import { isSameOrigin } from "@/lib/same-origin";
import { readServiceCatalog, writeServiceCatalog } from "@/lib/service-catalog";
import { readServiceGallery, writeServiceGallery } from "@/lib/service-gallery";
import { getServiceKey } from "@/lib/service-key";

export const runtime = "nodejs";
export const maxDuration = 30;

const maxNameLength = 120;
const maxPriceLength = 30;
const maxDurationLength = 60;

function errorResponse(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

async function readFields(request: NextRequest) {
  try {
    const body: unknown = await request.json();
    return body && typeof body === "object" ? (body as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

function readText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return errorResponse("Niedozwolone źródło żądania.", 403);
  if (!(await hasAdminSession())) return errorResponse("Brak autoryzacji.", 401);

  const fields = await readFields(request);
  if (!fields) return errorResponse("Nieprawidłowe żądanie.", 400);

  const categoryId = readText(fields.categoryId);
  const name = readText(fields.name);
  const price = readText(fields.price);
  const duration = readText(fields.duration);

  if (name.length < 2 || name.length > maxNameLength) {
    return errorResponse(`Nazwa usługi musi mieć od 2 do ${maxNameLength} znaków.`, 400);
  }
  if (!price || price.length > maxPriceLength || !/\d/.test(price)) {
    return errorResponse("Podaj cenę z liczbą, np. 150 zł.", 400);
  }
  if (duration.length > maxDurationLength) {
    return errorResponse(`Czas trwania może mieć maksymalnie ${maxDurationLength} znaków.`, 400);
  }

  const categories = await readServiceCatalog();
  const category = categories.find((item) => item.id === categoryId);
  if (!category) return errorResponse("Wybierz istniejącą kategorię.", 400);

  const normalizedName = name.toLocaleLowerCase("pl");
  if (category.services.some((service) => service.name.toLocaleLowerCase("pl") === normalizedName)) {
    return errorResponse("Usługa o tej nazwie już istnieje w tej kategorii.", 409);
  }

  const service: SalonService = duration ? { name, price, duration } : { name, price };
  category.services.push(service);

  try {
    await writeServiceCatalog(categories);
    return NextResponse.json({ categoryId, service }, { status: 201 });
  } catch (error) {
    console.error("Unable to add service", error);
    return errorResponse("Nie udało się zapisać usługi. Spróbuj ponownie.", 500);
  }
}

export async function PATCH(request: NextRequest) {
  if (!isSameOrigin(request)) return errorResponse("Niedozwolone źródło żądania.", 403);
  if (!(await hasAdminSession())) return errorResponse("Brak autoryzacji.", 401);

  const fields = await readFields(request);
  const serviceKey = readText(fields?.serviceKey);
  const price = readText(fields?.price);
  if (!serviceKey) return errorResponse("Nieprawidłowe żądanie.", 400);
  if (!price || price.length > maxPriceLength || !/\d/.test(price)) {
    return errorResponse("Podaj cenę z liczbą, np. 150 zł.", 400);
  }

  const categories = await readServiceCatalog();
  const service = categories
    .flatMap((category) => category.services.map((item) => ({ item, key: getServiceKey(category.id, item.name) })))
    .find((entry) => entry.key === serviceKey)?.item;
  if (!service) return errorResponse("Nie znaleziono usługi.", 404);

  service.price = price;

  try {
    await writeServiceCatalog(categories);
    return NextResponse.json({ serviceKey, price });
  } catch (error) {
    console.error("Unable to update service price", error);
    return errorResponse("Nie udało się zapisać ceny. Spróbuj ponownie.", 500);
  }
}

export async function DELETE(request: NextRequest) {
  if (!isSameOrigin(request)) return errorResponse("Niedozwolone źródło żądania.", 403);
  if (!(await hasAdminSession())) return errorResponse("Brak autoryzacji.", 401);

  const fields = await readFields(request);
  const serviceKey = readText(fields?.serviceKey);
  if (!serviceKey) return errorResponse("Nieprawidłowe żądanie.", 400);

  const categories = await readServiceCatalog();
  let removed = false;
  for (const category of categories) {
    const index = category.services.findIndex((service) => getServiceKey(category.id, service.name) === serviceKey);
    if (index !== -1) {
      category.services.splice(index, 1);
      removed = true;
      break;
    }
  }
  if (!removed) return errorResponse("Nie znaleziono usługi.", 404);

  try {
    await writeServiceCatalog(categories);

    const gallery = await readServiceGallery();
    const images = gallery[serviceKey] ?? [];
    await Promise.all(images.map((image) => del(image.pathname)));
    delete gallery[serviceKey];
    await writeServiceGallery(gallery);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Unable to delete service", error);
    return errorResponse("Nie udało się usunąć usługi.", 500);
  }
}
