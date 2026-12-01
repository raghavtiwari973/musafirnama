/**
 * API client for the Prachi Travel Agency public API.
 * Connects the Next.js frontend to FastAPI / Google Sheets CMS.
 */

const PROD_BACKEND_URL = "https://musafirnama-backend.onrender.com";
const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE ||
  (typeof window !== "undefined" &&
  window.location.hostname !== "localhost" &&
  window.location.hostname !== "127.0.0.1"
    ? PROD_BACKEND_URL
    : "http://localhost:8000");

type Json = Record<string, unknown>;

async function request(
  path: string,
  { method = "GET", body, headers }: { method?: string; body?: unknown; headers?: HeadersInit } = {}
): Promise<{ data: unknown; meta?: unknown }> {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: { "Content-Type": "application/json", ...headers },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`API ${method} ${path} failed (${res.status}): ${text}`);
  }

  return (await res.json()) as { data: unknown; meta?: unknown };
}

/** Home page payload: settings, services, destinations, packages, testimonials */
export async function fetchHome() {
  return request("/api/v1/public/home");
}

/** Services */
export async function fetchServices() {
  return request("/api/v1/public/services");
}

/** Destinations list */
export async function fetchDestinations() {
  return request("/api/v1/public/destinations");
}

/** Single destination by slug */
export async function fetchDestination(slug: string) {
  return request(`/api/v1/public/destinations/${slug}`);
}

/** Packages list */
export async function fetchPackages() {
  return request("/api/v1/public/packages");
}

/** Single package by slug (includes itinerary) */
export async function fetchPackage(slug: string) {
  return request(`/api/v1/public/packages/${slug}`);
}

/** Gallery */
export async function fetchGallery() {
  return request("/api/v1/public/gallery");
}

/** Testimonials (published only) */
export async function fetchTestimonials() {
  return request("/api/v1/public/testimonials");
}

/** Legal/info page by slug (privacy, terms, cancellation) */
export async function fetchPage(slug: string) {
  return request(`/api/v1/public/pages/${slug}`);
}

/** Navigation menu */
export async function fetchNavigation() {
  return request("/api/v1/public/navigation");
}

/** Footer content */
export async function fetchFooter() {
  return request("/api/v1/public/footer");
}

/** Submit a booking enquiry */
export async function submitEnquiry(
  type: "flights" | "trains" | "buses" | "hotels" | "custom-tour" | "contact",
  body: Json
) {
  return request(`/api/v1/public/enquiries/${type}`, {
    method: "POST",
    body,
  });
}
