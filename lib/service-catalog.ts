import { get, put } from "@vercel/blob";
import { salonLocations } from "@/lib/salon-locations";
import { salonServiceCategories, type SalonServiceCategory } from "@/lib/salon-services";

export type SalonLocationSlug = (typeof salonLocations)[number]["slug"];
export type ServiceCatalog = Record<SalonLocationSlug, SalonServiceCategory[]>;

const catalogPath = "salon-catalog/salons.json";
const legacyCatalogPath = "salon-catalog/services.json";

function createCatalog(categories: SalonServiceCategory[]): ServiceCatalog {
  return Object.fromEntries(
    salonLocations.map(({ slug }) => [slug, structuredClone(categories)]),
  ) as ServiceCatalog;
}

async function readStoredJson(pathname: string): Promise<unknown> {
  const stored = await get(pathname, { access: "private", useCache: false });
  if (!stored) return null;
  return new Response(stored.stream).json();
}

async function readLegacyCategories(): Promise<SalonServiceCategory[]> {
  const legacy = await readStoredJson(legacyCatalogPath);
  return Array.isArray(legacy) ? (legacy as SalonServiceCategory[]) : salonServiceCategories;
}

export async function readServiceCatalog(): Promise<ServiceCatalog> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return createCatalog(salonServiceCategories);

  try {
    const stored = await readStoredJson(catalogPath);
    const salons = stored && typeof stored === "object" ? (stored as Record<string, unknown>) : {};
    const hasEverySalon = salonLocations.every(({ slug }) => Array.isArray(salons[slug]));
    const fallback = hasEverySalon ? [] : await readLegacyCategories();

    return Object.fromEntries(
      salonLocations.map(({ slug }) => [
        slug,
        Array.isArray(salons[slug]) ? salons[slug] : structuredClone(fallback),
      ]),
    ) as ServiceCatalog;
  } catch (error) {
    console.error("Unable to read service catalog", error);
    return createCatalog(salonServiceCategories);
  }
}

export async function writeServiceCatalog(catalog: ServiceCatalog) {
  await put(catalogPath, JSON.stringify(catalog), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge: 60,
  });
}
