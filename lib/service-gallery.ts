import { list, put } from "@vercel/blob";
import { salonServiceCategories } from "@/lib/salon-services";
import { getServiceKey } from "@/lib/service-key";

export type ServiceGalleryImage = {
  pathname: string;
  url: string;
  uploadedAt: string;
};

export type ServiceGallery = Record<string, ServiceGalleryImage[]>;

const galleryManifestPath = "salon-gallery/manifest.json";

export function isKnownService(serviceKey: string) {
  return salonServiceCategories.some((category) =>
    category.services.some((service) => getServiceKey(category.id, service.name) === serviceKey),
  );
}

export async function readServiceGallery(): Promise<ServiceGallery> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return {};

  try {
    const { blobs } = await list({ prefix: galleryManifestPath, limit: 1 });
    const manifest = blobs.find((blob) => blob.pathname === galleryManifestPath);
    if (!manifest) return {};

    const response = await fetch(manifest.url, { cache: "no-store" });
    if (!response.ok) return {};

    const data: unknown = await response.json();
    if (!data || typeof data !== "object" || Array.isArray(data)) return {};
    return data as ServiceGallery;
  } catch (error) {
    console.error("Unable to read service gallery", error);
    return {};
  }
}

export async function writeServiceGallery(gallery: ServiceGallery) {
  await put(galleryManifestPath, JSON.stringify(gallery), {
    access: "public",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge: 0,
  });
}
