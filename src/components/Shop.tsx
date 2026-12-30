import { useMemo, useRef, useState, useEffect } from "react";
import { Search, X, SlidersHorizontal, ArrowUpDown, SearchX } from "lucide-react";
import { cn } from "../utils/cn";
import { ALL_PRODUCTS, TEES, LONGSLEEVES, type Category } from "../data/catalog";
import { useShop } from "../lib/shop";
import { useCardStagger, useReveal } from "../lib/anim";
import { SectionHead, Crest } from "./ui";
import ProductCard from "./ProductCard";

type CatFilter = "all" | Category;
type Sort = "featured" | "price-asc" | "price-desc" | "alpha";

const CATS: { id: CatFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "tees", label: "T-Shirts" },
  { id: "longsleeve", label: "Long-Sleeve" },
  { id: "hoodies", label: "Hoodies" },
];

const SIZES = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"];

export default function Shop() {
  const root = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const { filterCategory, setFilterCategory, shopSectionRef, searchInputRef } = useShop();
  const [query, setQuery] = useState("");
  const [size, setSize] = useState("all");
  const [sort, setSort] = useState<Sort>("featured");

  useReveal(root);

  const filtered = useMemo(() => {
    let list =
      filterCategory === "all"
        ? [...TEES, ...LONGSLEEVES]
        : filterCategory === "hoodies"
          ? ALL_PRODUCTS.filter((p) => p.category === "hoodies")
          : ALL_PRODUCTS.filter((p) => p.category === filterCategory);

    if (filterCategory !== "hoodies") {
      const q = query.trim().toLowerCase();
      if (q) {
        list = list.filter((p) =>
          [p.name, p.categoryLabel, p.shownIn ?? "", ...p.colors.map((c) => c.name)]
            .join(" ")
            .toLowerCase()
            .includes(q)
        );
      }
      if (size !== "all") {
        list = list.filter((p) => p.sizes.some((s) => s.label === size));
      }
      switch (sort) {
        case "price-asc":
          list = [...list].sort((a, b) => a.price - b.price);
          break;
        case "price-desc":
          list = [...list].sort((a, b) => b.price - a.price);
          break;
        case "alpha":
          list = [...list].sort((a, b) => a.name.localeCompare(b.name));
          break;
      }
    }
    return list;
  }, [filterCategory, query, size, sort]);

  const filterKey = filtered.map((p) => p.id).join("|") + sort;
  useCardStagger(gridRef, "[data-card]", [filterKey]);

  const hasActiveFilters = query !== "" || size !== "all" || sort !== "featured" || filterCategory !== "all";
  const clearAll = () => {
    setQuery("");
    setSize("all");
    setSort("featured");
    setFilterCategory("all");
  };

  /* keep the section ref stable for the navbar search shortcut */
  useEffect(() => {
    shopSectionRef.current = root.current;
  }, [shopSectionRef]);

  const realCount = filtered.filter((p) => !p.placeholder).length;

  return (
    <section ref={root} id="shop" className="relative bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHead
          kicker={`The collection · ${TEES.length + LONGSLEEVES.length} published styles`}
          title="Shop the Hound"
          right={
            <p className="ph-label text-[10px] text-muted" aria-live="polite">
              {filterCategory === "hoodies"
                ? "1 placeholder listing"
                : `Showing ${realCount} of ${TEES.length + LONGSLEEVES.length} styles`}
            </p>
          }
        />

        {/* Toolbar */}
        <div className="ph-card mb-10 flex flex-col gap-4 p-4 sm:p-5" data-reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            {/* Search */}
            <label className="relative flex-1">
              <span className="sr-only">Search products</span>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-muted" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tees, long sleeves, colors…"
                className="ph-input pl-11"
                disabled={filterCategory === "hoodies"}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-muted hover:text-ink"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </label>

            <div className="flex flex-wrap items-center gap-3">
              {/* Size */}
              <label className="flex items-center gap-2">
                <span className="ph-label text-[9px] text-muted">Size</span>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="ph-input w-auto cursor-pointer py-2.5 pr-8 text-xs font-bold uppercase tracking-wider"
                  disabled={filterCategory === "hoodies"}
                  aria-label="Filter by size"
                >
                  <option value="all">All sizes</option>
                  {SIZES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </label>
              {/* Sort */}
              <label className="flex items-center gap-2">
                <ArrowUpDown className="h-3.5 w-3.5 text-muted" />
                <span className="sr-only">Sort products</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as Sort)}
                  className="ph-input w-auto cursor-pointer py-2.5 pr-8 text-xs font-bold uppercase tracking-wider"
                  disabled={filterCategory === "hoodies"}
                  aria-label="Sort products"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price · Low to High</option>
                  <option value="price-desc">Price · High to Low</option>
                  <option value="alpha">Name · A to Z</option>
                </select>
              </label>
              {hasActiveFilters && (
                <button type="button" className="ph-link text-accent" onClick={clearAll}>
                  <X className="h-3.5 w-3.5" /> Clear filters
                </button>
              )}
            </div>
          </div>

          {/* Category chips */}
          <div className="flex flex-wrap items-center gap-2 border-t border-line pt-4">
            <SlidersHorizontal className="mr-1 h-4 w-4 text-muted" />
            {CATS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setFilterCategory(c.id)}
                className={cn(
                  "ph-chip",
                  filterCategory === c.id
                    ? "border-ink bg-ink text-paper"
                    : "border-line bg-paper text-ink/70 hover:border-ink hover:text-ink"
                )}
                aria-pressed={filterCategory === c.id}
              >
                {c.label}
                <span className={cn("text-[9px]", filterCategory === c.id ? "text-accent" : "text-muted")}>
                  {c.id === "all" ? TEES.length + LONGSLEEVES.length : c.id === "tees" ? TEES.length : c.id === "longsleeve" ? LONGSLEEVES.length : "soon"}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div
            ref={gridRef}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="ph-card flex flex-col items-center gap-5 px-6 py-20 text-center">
            <Crest className="h-14 w-auto text-ink/25" />
            <div>
              <h3 className="ph-display text-3xl text-ink">No tracks found</h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                Nothing in the collection matches{" "}
                {query ? <>“<span className="font-bold text-ink">{query}</span>”</> : "these filters"}{" "}
                {size !== "all" ? <>in size {size}</> : ""}. Try a different search or clear the filters.
              </p>
            </div>
            <button type="button" className="ph-btn ph-btn-solid" onClick={clearAll}>
              <SearchX className="h-4 w-4" /> Clear filters & search
            </button>
          </div>
        )}

        {filterCategory === "hoodies" && (
          <p className="ph-label mt-8 flex items-center gap-2 text-[9px] text-muted" data-reveal>
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            Placeholder listing — hoodie product data will replace this entry when published.
          </p>
        )}
      </div>
    </section>
  );
}
