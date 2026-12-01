import type { Metadata } from "next";
import { cookies } from "next/headers";
import { AdminGallery } from "@/components/admin-gallery";
import { adminCookieName, isAdminPasswordConfigured, isValidAdminSession } from "@/lib/admin-auth";
import { readServiceGallery } from "@/lib/service-gallery";
import { salonServiceCategories } from "@/lib/salon-services";

export const metadata: Metadata = {
  title: "Panel administratora | Lidia Salon Kosmetyczny",
  description: "Zarządzaj zdjęciami realizacji usług w salonie Lidia.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const cookieStore = await cookies();
  const isAuthenticated = isValidAdminSession(cookieStore.get(adminCookieName)?.value);
  const gallery = await readServiceGallery();

  return (
    <AdminGallery
      categories={salonServiceCategories}
      initialGallery={gallery}
      isAuthenticated={isAuthenticated}
      isPasswordConfigured={isAdminPasswordConfigured()}
    />
  );
}
