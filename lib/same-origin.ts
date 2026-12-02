import type { NextRequest } from "next/server";

export function isSameOrigin(request: NextRequest) {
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
