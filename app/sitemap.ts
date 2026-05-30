import type { MetadataRoute } from "next";
import { fetchItems } from "@/lib/items";

const BASE = "https://jfrestoration.co.nz";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const items = await fetchItems();

  return [
    { url: BASE, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/items`, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE}/contact`, changeFrequency: "yearly", priority: 0.7 },
    ...items.map((item) => ({
      url: `${BASE}/items/${item.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
