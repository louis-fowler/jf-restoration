"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Item } from "@/lib/items";
import {
  DEFAULT_FILTERS,
  filterItems,
  getCategories,
  type FilterState,
  type SoldFilter,
  type SortOption,
} from "@/lib/filter-items";

export default function ItemsView({ items }: { items: Item[] }) {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  const categories = useMemo(() => getCategories(items), [items]);
  const filtered = useMemo(() => filterItems(items, filters), [items, filters]);

  const set = <K extends keyof FilterState>(key: K, value: FilterState[K]) =>
    setFilters((f) => ({ ...f, [key]: value }));

  const toggleCategory = (cat: string) =>
    setFilters((f) => ({
      ...f,
      categories: f.categories.includes(cat)
        ? f.categories.filter((c) => c !== cat)
        : [...f.categories, cat],
    }));

  const hasActiveFilters =
    filters.query ||
    filters.categories.length > 0 ||
    filters.sold !== "all" ||
    filters.sort !== "date-desc";

  const clearFilters = () => setFilters(DEFAULT_FILTERS);

  return (
    <>
      {/* ── Toolbar ─────────────────────────────────── */}
      <div className="plp__toolbar">
        <div className="plp__search-wrap">
          <input
            className="plp__search"
            type="search"
            placeholder="Search items…"
            value={filters.query}
            onChange={(e) => set("query", e.target.value)}
            aria-label="Search items"
          />
        </div>

        <div className="plp__controls">
          <select
            className="plp__select"
            value={filters.sold}
            onChange={(e) => set("sold", e.target.value as SoldFilter)}
            aria-label="Availability"
          >
            <option value="all">All</option>
            <option value="available">Available</option>
            <option value="sold">Sold</option>
          </select>

          <select
            className="plp__select"
            value={filters.sort}
            onChange={(e) => set("sort", e.target.value as SortOption)}
            aria-label="Sort by"
          >
            <option value="date-desc">Newest first</option>
            <option value="date-asc">Oldest first</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name-asc">Name A–Z</option>
          </select>
        </div>
      </div>

      {/* ── Category chips ───────────────────────────── */}
      {categories.length > 0 && (
        <div className="plp__categories">
          {categories.map((cat) => (
            <button
              key={cat}
              className={[
                "plp__category-chip",
                filters.categories.includes(cat)
                  ? "plp__category-chip--active"
                  : "",
              ]
                .filter(Boolean)
                .join(" ")}
              onClick={() => toggleCategory(cat)}
              type="button"
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* ── Results meta ─────────────────────────────── */}
      <div className="plp__meta">
        <span className="plp__count">
          {filtered.length} {filtered.length === 1 ? "item" : "items"}
        </span>
        {hasActiveFilters && (
          <button className="plp__clear" type="button" onClick={clearFilters}>
            Clear filters
          </button>
        )}
      </div>

      {/* ── Grid ─────────────────────────────────────── */}
      {filtered.length === 0 ? (
        <p className="plp__empty">No items match your search.</p>
      ) : (
        <ul className="plp__grid">
          {filtered.map((item) => (
            <li key={item.id}>
              <Link href={`/items/${item.slug}`} className="item-card">
                <div className="item-card__image-wrap">
                  <Image
                    src={item.images[0]}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="item-card__image"
                  />
                  {item.sold && (
                    <span className="item-card__badge item-card__badge--sold">
                      Sold
                    </span>
                  )}
                </div>
                <div className="item-card__info">
                  <p className="item-card__name">{item.name}</p>
                  <p
                    className={[
                      "item-card__price",
                      item.sold ? "item-card__price--sold" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {item.sold
                      ? "Sold"
                      : item.price !== null
                        ? `NZ$${item.price.toLocaleString("en-NZ", { minimumFractionDigits: 2 })}`
                        : "POA"}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
