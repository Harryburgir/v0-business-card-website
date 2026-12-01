export function getServiceKey(categoryId: string, serviceName: string) {
  return `${categoryId}/${encodeURIComponent(serviceName)}`;
}
