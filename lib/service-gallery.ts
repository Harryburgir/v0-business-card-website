import { get, put } from "@vercel/blob";
import type { SalonServiceCategory } from "@/lib/salon-services";
import { getServiceKey } from "@/lib/service-key";

export type ServiceGalleryImage = {
  pathname: string;
  url: string;
  uploadedAt: string;
};

export type ServiceGallery = Record<string, ServiceGalleryImage[]>;

const galleryManifestPath = "salon-gallery/manifest.json";

export function isKnownService(categories: SalonServiceCategory[], serviceKey: string) {
  return categories.some((category) =>
    category.services.some((service) => getServiceKey(category.id, service.name) === serviceKey),
  );
}

export async function readServiceGallery(): Promise<ServiceGallery> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return {};

  try {
    const storedManifest = await get(galleryManifestPath, { access: "private", useCache: false });
    if (!storedManifest) return {};

    const data: unknown = await new Response(storedManifest.stream).json();
    if (!data || typeof data !== "object" || Array.isArray(data)) return {};
    return data as ServiceGallery;
  } catch (error) {
    console.error("Unable to read service gallery", error);
    return {};
  }
}

export async function writeServiceGallery(gallery: ServiceGallery) {
  await put(galleryManifestPath, JSON.stringify(gallery), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge: 60,
  });
}
