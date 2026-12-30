import { useEffect, useMemo, useRef, useState } from "react";
import {
  X, Minus, Plus, ShoppingBag, Check, Ruler, ChevronDown, AlertCircle, ArrowRight, Truck,
} from "lucide-react";
import { cn } from "../utils/cn";
import { garmentUrl, money, BRAND } from "../data/catalog";
import { useShop, useScrollLock } from "../lib/shop";
import { GarmentImg, Swatch, Streak } from "./ui";

export default function QuickView() {
  const { quickView: product, closeQuickView, addToBag, toast, openBag, openSizeGuide } = useShop();
  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);
  const [fabricOpen, setFabricOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useScrollLock(!!product);

  /* reset when a new product opens */
  useEffect(() => {
    if (product) {
      const shownIdx = Math.max(0, product.colors.findIndex((c) => c.name === product.shownIn));
      setColorIdx(shownIdx);
      setSize("");
      setQty(1);
      setError("");
      setAdded(false);
      setFabricOpen(false);
      window.setTimeout(() => panelRef.current?.focus(), 60);
    }
  }, [product]);

  /* escape to close */
  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeQuickView();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, closeQuickView]);

  const color = product?.colors[colorIdx];
  const sizeOpt = useMemo(() => product?.sizes.find((s) => s.label === size), [product, size]);
  const unitPrice = product ? product.price + (sizeOpt?.surcharge ?? 0) : 0;

  if (!product) return null;

  const handleAdd = () => {
    if (!size) {
      setError("Select a size to continue — every piece is made to order.");
      setAdded(false);
      return;
    }
    if (!color) {
      setError("Select a color to continue.");
      return;
    }
    setError("");
    addToBag(product.id, color.name, size, qty, unitPrice);
    setAdded(true);
    toast(`${product.name} · ${color.name} · ${size} added to your bag`);
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} quick view`}
    >
      <div
        className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
        onClick={closeQuickView}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        tabIndex={-1}
        className="relative flex max-h-[94svh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[6px] bg-paper shadow-2xl outline-none sm:max-h-[88vh] sm:rounded-[6px]"
      >
        {/* close */}
        <button
          type="button"
          onClick={closeQuickView}
          className="ph-icon-btn absolute right-3 top-3 z-10 border border-line bg-paper text-ink"
          aria-label="Close quick view"
        >
          <X className="h-5 w-5" />
        </button>

        {added ? (
          /* ——— success state ——— */
          <div className="flex flex-1 flex-col items-center justify-center gap-5 p-8 text-center sm:p-14">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-success/15 text-success">
              <Check className="h-8 w-8" strokeWidth={3} />
            </span>
            <div>
              <p className="ph-label text-[10px] text-accent">Added to your bag</p>
              <h3 className="ph-display mt-2 text-3xl text-ink sm:text-4xl">Nice pick.</h3>
              <p className="mx-auto mt-3 max-w-sm text-sm text-muted">
                {product.name} · {color?.name} · {size} · Qty {qty} — {money(unitPrice * qty)}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                className="ph-btn ph-btn-solid"
                onClick={() => {
                  closeQuickView();
                  openBag();
                }}
              >
                <ShoppingBag className="h-4 w-4" /> View Bag
              </button>
              <button
                type="button"
                className="ph-btn ph-btn-outline text-ink"
                onClick={() => {
                  setAdded(false);
                  setSize("");
                  setQty(1);
                }}
              >
                Keep Browsing <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <p className="ph-label text-[9px] text-muted">{BRAND.madeToOrder}</p>
          </div>
        ) : (
          <div className="grid flex-1 grid-cols-1 overflow-y-auto sm:grid-cols-2">
            {/* ——— image ——— */}
            <div
              className="relative flex min-h-[300px] items-center justify-center p-8 sm:min-h-full sm:p-10"
              style={{
                background: color
                  ? `radial-gradient(circle at 50% 42%, ${color.hex}33, var(--color-tile) 75%)`
                  : "var(--color-tile)",
              }}
            >
              <span className="absolute left-4 top-4">
                <span className="ph-label rounded-[3px] border border-ink/10 bg-paper/90 px-2.5 py-1.5 text-[9px] text-ink/80">
                  {product.categoryLabel}
                </span>
              </span>
              <div className="w-full max-w-[340px] p-2 transition-transform duration-500 [transition-timing-function:cubic-bezier(.19,.8,.3,1)] hover:scale-[1.04]">
                {color && (
                  <GarmentImg
                    key={color.asset + color.name}
                    src={garmentUrl(color.asset, color.name, "zoom")}
                    alt={`${product.name} in ${color.name}`}
                    hex={color.hex}
                    eager
                    className="drop-shadow-[0_28px_36px_rgb(16_24_32/0.22)]"
                  />
                )}
              </div>
              {/* swatch rail */}
              {product.colors.length > 0 && (
                <div className="absolute inset-x-0 bottom-4 flex flex-wrap items-center justify-center gap-2 px-4">
                  {product.colors.map((c, i) => (
                    <Swatch
                      key={c.shade + c.asset}
                      hex={c.hex}
                      name={c.name}
                      active={i === colorIdx}
                      onClick={() => setColorIdx(i)}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* ——— details ——— */}
            <div className="flex flex-col gap-5 p-6 sm:p-8">
              <div>
                <p className="ph-label mb-2 flex items-center gap-2 text-[9px] text-accent">
                  <Streak className="h-2.5 w-4" /> {product.categoryLabel}
                </p>
                <h2 className="ph-display text-3xl text-ink sm:text-4xl">{product.name}</h2>
                <div className="mt-2 flex items-baseline gap-3">
                  <p className="ph-display text-2xl text-ink">{money(unitPrice)}</p>
                  {sizeOpt && sizeOpt.surcharge > 0 && (
                    <p className="text-xs text-muted">
                      includes +{money(sizeOpt.surcharge)} {size} surcharge
                    </p>
                  )}
                </div>
                {product.tagline && <p className="mt-2 text-sm font-semibold text-ink/80">{product.tagline}</p>}
              </div>

              <p className="text-sm leading-relaxed text-muted">{product.description}</p>

              {/* color */}
              {product.colors.length > 0 && (
                <div>
                  <p className="ph-label mb-2 text-[9px] text-ink">
                    Color · <span className="text-accent">{color?.name}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((c, i) => (
                      <button
                        key={c.shade + c.asset}
                        type="button"
                        onClick={() => setColorIdx(i)}
                        aria-pressed={i === colorIdx}
                        title={c.name}
                        className={cn(
                          "cursor-pointer rounded-[3px] border px-3 py-2 text-[11px] font-bold transition-all",
                          i === colorIdx
                            ? "border-ink bg-ink text-paper"
                            : "border-line bg-paper text-ink/70 hover:border-ink"
                        )}
                      >
                        <span className="mr-2 inline-block h-3 w-3 rounded-full align-middle ring-1 ring-black/10" style={{ backgroundColor: c.hex }} />
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* size */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <p className="ph-label text-[9px] text-ink">
                    Size {size && <span className="text-accent">· {size}</span>}
                  </p>
                  <button type="button" onClick={openSizeGuide} className="ph-link text-[10px] text-muted hover:text-accent">
                    <Ruler className="h-3.5 w-3.5" /> Size guide
                  </button>
                </div>
                <div className={cn("grid grid-cols-4 gap-2 sm:grid-cols-4", error && !size && "animate-[shake_0.4s_ease]")}>
                  {product.sizes.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => {
                        setSize(s.label);
                        setError("");
                      }}
                      aria-pressed={size === s.label}
                      className={cn(
                        "cursor-pointer rounded-[3px] border py-2.5 text-xs font-bold transition-all",
                        size === s.label
                          ? "border-accent bg-accent text-ink"
                          : "border-line bg-paper text-ink/75 hover:border-ink"
                      )}
                    >
                      {s.label}
                      {s.surcharge > 0 && <span className="block text-[8px] font-semibold opacity-70">+{money(s.surcharge)}</span>}
                    </button>
                  ))}
                </div>
                {error && (
                  <p role="alert" className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-danger">
                    <AlertCircle className="h-3.5 w-3.5" /> {error}
                  </p>
                )}
              </div>

              {/* qty + add */}
              <div className="flex items-stretch gap-3">
                <div className="flex items-center rounded-[3px] border border-line">
                  <button
                    type="button"
                    className="flex h-full w-10 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-tile disabled:opacity-30"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    disabled={qty <= 1}
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-bold" aria-live="polite">{qty}</span>
                  <button
                    type="button"
                    className="flex h-full w-10 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-tile disabled:opacity-30"
                    onClick={() => setQty((q) => Math.min(9, q + 1))}
                    disabled={qty >= 9}
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <button type="button" className="ph-btn ph-btn-solid flex-1" onClick={handleAdd}>
                  <ShoppingBag className="h-4 w-4" /> Add to Bag — {money(unitPrice * qty)}
                </button>
              </div>

              {/* fabric disclosure */}
              <div className="border-t border-line">
                <button
                  type="button"
                  className="flex w-full cursor-pointer items-center justify-between py-3.5 text-left"
                  onClick={() => setFabricOpen((v) => !v)}
                  aria-expanded={fabricOpen}
                >
                  <span className="ph-label text-[10px] text-ink">Fabric & fit</span>
                  <ChevronDown className={cn("h-4 w-4 text-muted transition-transform duration-300", fabricOpen && "rotate-180")} />
                </button>
                <div className={cn("grid transition-all duration-300", fabricOpen ? "grid-rows-[1fr] pb-3" : "grid-rows-[0fr]")}>
                  <div className="overflow-hidden">
                    <p className="text-xs leading-relaxed text-muted">{product.fabric}</p>
                  </div>
                </div>
              </div>

              <p className="flex items-center gap-2 text-[11px] text-muted">
                <Truck className="h-4 w-4 shrink-0 text-accent" /> {BRAND.madeToOrder}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
