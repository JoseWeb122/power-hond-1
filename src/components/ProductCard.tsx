import { useState } from "react";
import { Plus, ArrowUpRight, Bell } from "lucide-react";
import { cn } from "../utils/cn";
import { garmentUrl, money, type Product } from "../data/catalog";
import { useShop } from "../lib/shop";
import { GarmentImg, Swatch, Streak } from "./ui";
import { scrollToId } from "../lib/anim";

export default function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { openQuickView } = useShop();
  const [colorIdx, setColorIdx] = useState(0);
  const color = product.colors[colorIdx] ?? product.colors[0];

  if (product.placeholder) {
    return (
      <article className="ph-card group relative flex flex-col overflow-hidden" data-card>
        <div className="relative aspect-square overflow-hidden bg-deep">
          <img
            src="https://images.pexels.com/photos/28593697/pexels-photo-28593697.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=900"
            alt="A dog springing through fresh snow on an alpine ridge"
            loading="lazy"
            className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep/85 via-deep/20 to-transparent" />
          <span className="ph-label absolute left-4 top-4 rounded-[3px] bg-accent px-2.5 py-1.5 text-[9px] text-ink">
            Coming soon
          </span>
          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="ph-label mb-1 text-[9px] text-sun">Placeholder listing</p>
            <h3 className="ph-display text-2xl text-paper">Hoodies</h3>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-2 p-5">
          <p className="text-xs leading-relaxed text-muted">
            The hoodie collection hasn't been published yet. No name, price or design is shown —
            this slot is reserved for the upcoming release.
          </p>
          <button
            type="button"
            className="ph-btn ph-btn-ink mt-auto w-full"
            onClick={() => scrollToId("newsletter")}
          >
            <Bell className="h-4 w-4" /> Notify me at launch
          </button>
        </div>
      </article>
    );
  }

  const shown = color ?? product.colors[0];

  return (
    <article className="ph-card group relative flex flex-col overflow-hidden" data-card>
      {/* Image */}
      <div
        className="relative block aspect-square w-full overflow-hidden"
        style={{
          background: shown
            ? `radial-gradient(circle at 50% 40%, ${shown.hex}2e, var(--color-tile) 72%)`
            : "var(--color-tile)",
        }}
      >
        <button
          type="button"
          onClick={() => openQuickView(product)}
          className="absolute inset-0 block cursor-pointer overflow-hidden text-left"
          aria-label={`View ${product.name} details`}
        >
          <span className="absolute inset-0 block p-6 transition-transform duration-700 [transition-timing-function:cubic-bezier(.19,.8,.3,1)] group-hover:scale-[1.07] sm:p-7">
            {shown && (
              <GarmentImg
                src={garmentUrl(shown.asset, shown.name)}
                alt={`${product.name} in ${shown.name}`}
                hex={shown.hex}
                className="drop-shadow-[0_18px_24px_rgb(16_24_32/0.18)]"
              />
            )}
          </span>
        </button>
        <span className="ph-label pointer-events-none absolute left-3.5 top-3.5 rounded-[3px] border border-ink/10 bg-paper/90 px-2 py-1 text-[8.5px] text-ink/80 backdrop-blur-sm">
          {product.categoryLabel}
        </span>
        {product.tagline && (
          <span className="ph-label pointer-events-none absolute right-3.5 top-3.5 hidden rounded-[3px] bg-ink px-2 py-1 text-[8.5px] text-sun sm:block">
            Featured
          </span>
        )}
        {/* Quick add — slides up on hover, always visible on touch */}
        <button
          type="button"
          className={cn(
            "ph-btn ph-btn-solid absolute inset-x-3.5 bottom-3.5 translate-y-0 opacity-100 transition-all duration-300 sm:translate-y-3 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-within:translate-y-0 sm:group-focus-within:opacity-100"
          )}
          aria-label={`Quick add ${product.name}`}
          onClick={() => openQuickView(product)}
        >
          <Plus className="h-4 w-4" strokeWidth={3} /> Quick Add
        </button>
      </div>

      {/* Meta */}
      <div className="flex flex-1 flex-col gap-1.5 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[15px] font-bold leading-snug text-ink">
            <button
              type="button"
              className="cursor-pointer text-left transition-colors hover:text-accent"
              onClick={() => openQuickView(product)}
            >
              {product.name}
            </button>
          </h3>
          <p className="ph-display shrink-0 pt-0.5 text-lg text-ink">{money(product.price)}</p>
        </div>
        {product.shownIn && (
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            {product.colors.length} colors · shown in {product.shownIn}
          </p>
        )}
        <div className="mt-1.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {product.colors.slice(0, compact ? 4 : 6).map((c, i) => (
              <Swatch
                key={c.shade + c.asset}
                hex={c.hex}
                name={c.name}
                size="sm"
                active={i === colorIdx}
                onClick={() => setColorIdx(i)}
              />
            ))}
            {product.colors.length > (compact ? 4 : 6) && (
              <span className="text-[10px] font-bold text-muted">+{product.colors.length - (compact ? 4 : 6)}</span>
            )}
          </div>
          <button
            type="button"
            className="ph-link text-[10px] text-ink/70"
            onClick={() => openQuickView(product)}
          >
            View Details <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
        {color && (
          <p className="mt-1 flex items-center gap-1.5 text-[11px] text-muted">
            <Streak className="h-2 w-3" /> {color.name}
          </p>
        )}
      </div>
    </article>
  );
}
