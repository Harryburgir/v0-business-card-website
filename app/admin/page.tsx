import type { Metadata } from "next";
import { cookies } from "next/headers";
import { AdminGallery } from "@/components/admin-gallery";
import { adminCookieName, isAdminPasswordConfigured, isValidAdminSession } from "@/lib/admin-auth";
import { readServiceCatalog } from "@/lib/service-catalog";
import { readServiceGallery } from "@/lib/service-gallery";

export const metadata: Metadata = {
  title: "Panel administratora | Lidia Salon Kosmetyczny",
  description: "Zarządzaj zdjęciami realizacji usług w salonie Lidia.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const cookieStore = await cookies();
  const isAuthenticated = isValidAdminSession(cookieStore.get(adminCookieName)?.value);
  const categories = await readServiceCatalog();
  const gallery = await readServiceGallery();

  return (
    <AdminGallery
      initialCategories={categories}
      initialGallery={gallery}
      isAuthenticated={isAuthenticated}
      isPasswordConfigured={isAdminPasswordConfigured()}
    />
  );
}
