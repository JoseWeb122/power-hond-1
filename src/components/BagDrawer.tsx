import { useEffect, useState } from "react";
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight, CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { cn } from "../utils/cn";
import { garmentUrl, money, productById, BRAND } from "../data/catalog";
import { useShop, useScrollLock } from "../lib/shop";
import { scrollToId } from "../lib/anim";
import { GarmentImg, Crest, Streak } from "./ui";

export default function BagDrawer() {
  const { bag, bagOpen, closeBag, bagCount, subtotal, setQty, removeLine, clearBag, toast } = useShop();
  const [checkout, setCheckout] = useState<"idle" | "loading" | "done">("idle");
  const [lastTotal, setLastTotal] = useState(0);

  useScrollLock(bagOpen);

  useEffect(() => {
    if (bagOpen) setCheckout("idle");
  }, [bagOpen]);

  useEffect(() => {
    if (!bagOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBag();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [bagOpen, closeBag]);

  const continueShopping = () => {
    closeBag();
    window.setTimeout(() => scrollToId("shop"), 250);
  };

  const placeDemoOrder = () => {
    setLastTotal(subtotal);
    setCheckout("loading");
    window.setTimeout(() => {
      setCheckout("done");
      clearBag();
      toast("Demo checkout complete — no payment was processed", "info");
    }, 1100);
  };

  return (
    <div
      className={cn("fixed inset-0 z-[90]", bagOpen ? "pointer-events-auto" : "pointer-events-none")}
      aria-hidden={!bagOpen}
    >
      <div
        className={cn("absolute inset-0 bg-ink/70 backdrop-blur-sm transition-opacity duration-400", bagOpen ? "opacity-100" : "opacity-0")}
        onClick={closeBag}
        aria-hidden="true"
      />
      <aside
        className={cn(
          "absolute right-0 top-0 flex h-full w-full max-w-[28rem] flex-col bg-paper shadow-2xl transition-transform duration-500 [transition-timing-function:cubic-bezier(.19,.8,.3,1)]",
          bagOpen ? "translate-x-0" : "translate-x-full"
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
      >
        {/* header */}
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="ph-display flex items-center gap-3 text-2xl text-ink">
            <ShoppingBag className="h-5 w-5 text-accent" /> Your Bag
            <span className="rounded-full bg-ink px-2.5 py-0.5 font-sans text-xs font-bold text-paper">{bagCount}</span>
          </h2>
          <button type="button" className="ph-icon-btn text-ink" onClick={closeBag} aria-label="Close bag">
            <X className="h-5 w-5" />
          </button>
        </div>

        {checkout === "done" ? (
          /* ——— demo confirmation ——— */
          <div className="flex flex-1 flex-col items-center justify-center gap-5 p-8 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-success/15 text-success">
              <CheckCircle2 className="h-8 w-8" />
            </span>
            <div>
              <p className="ph-label text-[10px] text-accent">Demo checkout</p>
              <h3 className="ph-display mt-2 text-3xl text-ink">Thanks, hound.</h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-muted">
                This was a simulated checkout for a {money(lastTotal)} bag. No payment was
                processed and no real order was placed.
              </p>
            </div>
            <button type="button" className="ph-btn ph-btn-solid" onClick={continueShopping}>
              Continue Shopping <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : bag.length === 0 ? (
          /* ——— empty state ——— */
          <div className="flex flex-1 flex-col items-center justify-center gap-5 p-8 text-center">
            <Crest className="h-16 w-auto text-ink/20" />
            <div>
              <h3 className="ph-display text-3xl text-ink">Your bag is empty</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm text-muted">
                Fresh powder is waiting. Grab a graphic tee before the first chair fills up.
              </p>
            </div>
            <button type="button" className="ph-btn ph-btn-solid" onClick={continueShopping}>
              <Streak className="h-3 w-5 text-ink" /> Continue Shopping
            </button>
          </div>
        ) : (
          <>
            {/* lines */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="divide-y divide-line">
                {bag.map((line) => {
                  const p = productById(line.productId);
                  if (!p) return null;
                  const color = p.colors.find((c) => c.name === line.color);
                  return (
                    <li key={line.key} className="flex gap-4 py-5">
                      <div
                        className="h-24 w-24 shrink-0 rounded-[3px] p-1.5"
                        style={{ background: `radial-gradient(circle at 50% 42%, ${color?.hex ?? "#ccc"}30, var(--color-tile) 78%)` }}
                      >
                        {color && (
                          <GarmentImg
                            src={garmentUrl(color.asset, color.name, "thumbnail")}
                            alt={`${p.name} in ${line.color}`}
                            hex={color.hex}
                          />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-sm font-bold leading-snug text-ink">{p.name}</h3>
                          <button
                            type="button"
                            className="cursor-pointer text-muted transition-colors hover:text-danger"
                            onClick={() => {
                              removeLine(line.key);
                              toast(`${p.name} removed from your bag`, "info");
                            }}
                            aria-label={`Remove ${p.name}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                          {color && <span className="inline-block h-3 w-3 rounded-full ring-1 ring-black/10" style={{ backgroundColor: color.hex }} />}
                          {line.color} · Size {line.size}
                        </p>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center rounded-[3px] border border-line">
                            <button
                              type="button"
                              className="flex h-8 w-8 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-tile"
                              onClick={() => setQty(line.key, line.qty - 1)}
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs font-bold">{line.qty}</span>
                            <button
                              type="button"
                              className="flex h-8 w-8 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-tile disabled:opacity-30"
                              onClick={() => setQty(line.key, line.qty + 1)}
                              disabled={line.qty >= 99}
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="ph-display text-lg text-ink">{money(line.unitPrice * line.qty)}</p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* footer */}
            <div className="border-t border-line bg-snow px-6 py-5">
              <div className="flex items-baseline justify-between">
                <span className="ph-label text-[10px] text-muted">Subtotal</span>
                <span className="ph-display text-3xl text-ink">{money(subtotal)}</span>
              </div>
              <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-muted">
                <ShieldCheck className="h-3.5 w-3.5 text-accent" /> {BRAND.madeToOrder}
              </p>
              <button
                type="button"
                className="ph-btn ph-btn-solid mt-4 w-full"
                onClick={placeDemoOrder}
                disabled={checkout === "loading"}
              >
                {checkout === "loading" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <ShoppingBag className="h-4 w-4" />
                )}
                {checkout === "loading" ? "Processing demo…" : "Checkout — Demo"}
              </button>
              <p className="mt-2.5 text-center text-[10px] leading-relaxed text-muted">
                Demo only — no payment details are collected and no real order is placed.
              </p>
              <button type="button" className="ph-link mx-auto mt-3 flex text-[10px] text-ink" onClick={continueShopping}>
                Continue Shopping <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
