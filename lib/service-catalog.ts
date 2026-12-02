import { get, put } from "@vercel/blob";
import { salonServiceCategories, type SalonServiceCategory } from "@/lib/salon-services";

const catalogPath = "salon-catalog/services.json";

export async function readServiceCatalog(): Promise<SalonServiceCategory[]> {
  const seed = () => structuredClone(salonServiceCategories);
  if (!process.env.BLOB_READ_WRITE_TOKEN) return seed();

  try {
    const storedCatalog = await get(catalogPath, { access: "private", useCache: false });
    if (!storedCatalog) return seed();

    const data: unknown = await new Response(storedCatalog.stream).json();
    return Array.isArray(data) ? (data as SalonServiceCategory[]) : seed();
  } catch (error) {
    console.error("Unable to read service catalog", error);
    return seed();
  }
}

export async function writeServiceCatalog(categories: SalonServiceCategory[]) {
  await put(catalogPath, JSON.stringify(categories), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge: 60,
  });
}
