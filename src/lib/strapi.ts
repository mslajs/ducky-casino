import "server-only";
import { BonusOffer, Guide, StrapiListResponse, StrapiSingleResponse } from "@/types/strapi";

const API_URL = process.env.STRAPI_API_URL;
const API_TOKEN = process.env.STRAPI_API_TOKEN;

if (!API_URL) {
  throw new Error("STRAPI_API_URL env variable is not defined");
}

async function fetchFromStrapi<T>(endpoint: string, queryParams: Record<string, string | number | undefined> = {}): Promise<T> {
  const url = new URL(`${API_URL}${endpoint}`);
  Object.entries(queryParams).forEach(([key, value]) => {
    if (value !== undefined) {
      url.searchParams.append(key, String(value));
    }
  });

  const res = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${API_TOKEN}`,
    },
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    console.error(await res.text());
    throw new Error(`Strapi request failed: ${res.status}`);
  }

  return res.json();
}

export async function getBonusOffers(params: { categorySlug?: string; limit?: number } = {}): Promise<BonusOffer[]> {
  const { categorySlug, limit } = params;
  const filters: Record<string, string> = { populate: "*" };
  if (limit) filters["pagination[pageSize]"] = String(limit);
  if (categorySlug) filters["filters[category][slug][$eq]"] = categorySlug;

  const json = await fetchFromStrapi<StrapiListResponse<BonusOffer>>("/bonus-offers", filters);
  return json.data.map((item) => ({ id: item.id, ...item.attributes }));
}

export async function getGuides(params: { limit?: number } = {}): Promise<Guide[]> {
  const { limit } = params;
  const filters: Record<string, string> = { populate: "*" };
  if (limit) filters["pagination[pageSize]"] = String(limit);

  const json = await fetchFromStrapi<StrapiListResponse<Guide>>("/guides", filters);
  return json.data.map((item) => ({ id: item.id, ...item.attributes }));
}

export async function getGuideBySlug(slug: string): Promise<Guide | null> {
  const json = await fetchFromStrapi<StrapiListResponse<Guide>>("/guides", {
    "filters[slug][$eq]": slug,
    populate: "*",
  });

  const guide = json.data[0];
  return guide ? { id: guide.id, ...guide.attributes } : null;
}
