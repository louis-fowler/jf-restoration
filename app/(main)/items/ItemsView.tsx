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
  const [open, setOpen] = useState(false);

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

  const activeCount =
    (filters.query ? 1 : 0) +
    filters.categories.length +
    (filters.sold !== "all" ? 1 : 0) +
    (filters.sort !== "date-desc" ? 1 : 0);

  const clearFilters = () => setFilters(DEFAULT_FILTERS);

  return (
    <>
      {/* ── Filter accordion ─────────────────────── */}
      {/* <div className="plp__accordion">
        <button
          className="plp__accordion-trigger"
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          <span className="plp__accordion-label">
            <svg
              className="plp__filter-icon"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 4h12M4 8h8M6 12h4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            Filter &amp; Sort
          </span>
          <span className="plp__accordion-right">
            {activeCount > 0 && (
              <span className="plp__active-badge">{activeCount}</span>
            )}
            <svg
              className={[
                "plp__chevron",
                open ? "plp__chevron--open" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 6l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>

        <div
          className={[
            "plp__accordion-body",
            open ? "plp__accordion-body--open" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <div className="plp__accordion-inner">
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
              <label className="plp__control-label">
                Availability
                <select
                  className="plp__select"
                  value={filters.sold}
                  onChange={(e) => set("sold", e.target.value as SoldFilter)}
                >
                  <option value="all">All</option>
                  <option value="available">Available</option>
                  <option value="sold">Sold</option>
                </select>
              </label>

              <label className="plp__control-label">
                Sort by
                <select
                  className="plp__select"
                  value={filters.sort}
                  onChange={(e) => set("sort", e.target.value as SortOption)}
                >
                  <option value="date-desc">Newest first</option>
                  <option value="date-asc">Oldest first</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                  <option value="name-asc">Name A–Z</option>
                </select>
              </label>
            </div>

            {categories.length > 0 && (
              <div className="plp__categories">
                <span className="plp__control-label">Category</span>
                <div className="plp__chip-row">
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
              </div>
            )}
          </div>
        </div>
      </div> */}

      {/* ── Results meta ─────────────────────────── */}
      {/* <div className="plp__meta">
        <span className="plp__count">
          {filtered.length} {filtered.length === 1 ? "item" : "items"}
        </span>
        {activeCount > 0 && (
          <button className="plp__clear" type="button" onClick={clearFilters}>
            Clear filters
          </button>
        )}
      </div> */}

      {/* ── Grid ─────────────────────────────────── */}
      {filtered.length === 0 ? (
        <p className="plp__empty">No items match your search.</p>
      ) : (
        <ul className="plp__grid">
          {filtered.map((item, i) => (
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
                  <span className="item-card__num">
                    № {String(i + 1).padStart(2, "0")}
                  </span>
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
                  <p className="item-card__category">{item.category}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

ItemsView.displayName = "ItemsView";
