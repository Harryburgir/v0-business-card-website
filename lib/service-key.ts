import type { ServiceCatalog } from "@/lib/service-catalog";

export function getServiceKey(categoryId: string, serviceName: string) {
  return `${categoryId}/${encodeURIComponent(serviceName)}`;
}

export function isServiceInCatalog(catalog: ServiceCatalog, serviceKey: string) {
  return Object.values(catalog).some((categories) =>
    categories.some((category) =>
      category.services.some((service) => getServiceKey(category.id, service.name) === serviceKey),
    ),
  );
}
