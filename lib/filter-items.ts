import Fuse, { type IFuseOptions } from "fuse.js";
import type { Item } from "./items";

export type SortOption = "date-desc" | "date-asc" | "price-asc" | "price-desc" | "name-asc";
export type SoldFilter = "all" | "available" | "sold";

export type FilterState = {
  query: string;
  categories: string[];
  sold: SoldFilter;
  sort: SortOption;
};

export const DEFAULT_FILTERS: FilterState = {
  query: "",
  categories: [],
  sold: "all",
  sort: "date-desc",
};

const fuseOptions: IFuseOptions<Item> = {
  keys: [
    { name: "name", weight: 0.4 },
    { name: "category", weight: 0.25 },
    { name: "tags", weight: 0.2 },
    { name: "description", weight: 0.1 },
  ],
  threshold: 0.35,
  ignoreLocation: true,
  includeScore: false,
};

export function filterItems(items: Item[], filters: FilterState): Item[] {
  let result = items;

  // Text search
  if (filters.query.trim()) {
    // Also check price as a plain string match before fuzzy
    const queryLower = filters.query.trim().toLowerCase();
    const priceMatches = items.filter(
      (item) => item.price !== null && String(item.price).includes(queryLower)
    );
    const priceMatchIds = new Set(priceMatches.map((i) => i.id));

    const fuse = new Fuse(items, fuseOptions);
    const fuzzyResults = fuse.search(filters.query.trim()).map((r) => r.item);
    const fuzzyIds = new Set(fuzzyResults.map((i) => i.id));

    // Union of fuzzy results and price matches, preserving fuzzy order then appending price-only
    result = [
      ...fuzzyResults,
      ...priceMatches.filter((i) => !fuzzyIds.has(i.id)),
    ];

    // If nothing matched, fall through with empty array
    if (result.length === 0 && priceMatchIds.size === 0) result = [];
  }

  // Category filter
  if (filters.categories.length > 0) {
    result = result.filter((item) => filters.categories.includes(item.category));
  }

  // Sold filter
  if (filters.sold === "available") {
    result = result.filter((item) => !item.sold);
  } else if (filters.sold === "sold") {
    result = result.filter((item) => item.sold);
  }

  // Sort (skip if text search active — relevance order is more useful)
  if (!filters.query.trim()) {
    result = [...result].sort((a, b) => {
      switch (filters.sort) {
        case "date-desc":
          return (b.dateAdded ?? "").localeCompare(a.dateAdded ?? "");
        case "date-asc":
          return (a.dateAdded ?? "").localeCompare(b.dateAdded ?? "");
        case "price-asc":
          return (a.price ?? Infinity) - (b.price ?? Infinity);
        case "price-desc":
          return (b.price ?? -Infinity) - (a.price ?? -Infinity);
        case "name-asc":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });
  }

  return result;
}

/** Derive sorted unique categories from an items array. */
export function getCategories(items: Item[]): string[] {
  const set = new Set(items.map((i) => i.category).filter(Boolean));
  return Array.from(set).sort();
}
