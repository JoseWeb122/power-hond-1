import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { productById } from "../data/catalog";
import { useShop } from "../lib/shop";
import { useReveal, scrollToId } from "../lib/anim";
import { SectionHead, Streak } from "./ui";
import ProductCard from "./ProductCard";

const FEATURED_IDS = ["tee-6", "tee-4", "tee-1", "tee-3", "tee-7", "tee-11", "tee-12", "tee-16"];

export default function Carousel() {
  const root = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const drag = useRef({ down: false, startX: 0, startScroll: 0, moved: false });
  const { setFilterCategory } = useShop();

  useReveal(root);

  const products = FEATURED_IDS.map((id) => productById(id)!).filter(Boolean);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const nudge = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 24 : 320;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  /* drag-to-scroll for pointer devices (touch uses native swipe) */
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = trackRef.current;
    if (!el) return;
    drag.current = { down: true, startX: e.clientX, startScroll: el.scrollLeft, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const el = trackRef.current;
    if (!el || !drag.current.down) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 6) drag.current.moved = true;
    el.scrollLeft = drag.current.startScroll - dx;
  };
  const endDrag = () => {
    drag.current.down = false;
  };

  return (
    <section ref={root} id="featured" className="relative overflow-hidden bg-ink py-20 text-paper sm:py-28">
      {/* ambient */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-52 -left-32 h-[420px] w-[420px] rounded-full bg-royal/15 blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHead
          light
          kicker="Featured designs"
          title="This Season's Hounds"
          right={
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="ph-icon-btn border border-paper/25 text-paper hover:border-accent hover:text-accent"
                onClick={() => nudge(-1)}
                disabled={!canPrev}
                aria-label="Previous products"
                style={{ opacity: canPrev ? 1 : 0.35 }}
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                className="ph-icon-btn border border-paper/25 text-paper hover:border-accent hover:text-accent"
                onClick={() => nudge(1)}
                disabled={!canNext}
                aria-label="Next products"
                style={{ opacity: canNext ? 1 : 0.35 }}
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          }
        />

        <p className="ph-label mb-8 flex items-center gap-2.5 text-[10px] text-paper/55" data-reveal>
          <Sparkles className="h-3.5 w-3.5 text-accent" />
          Drag, swipe or use the arrows — every design is printed to order.
        </p>
      </div>

      <div
        ref={trackRef}
        className="ph-snap relative flex cursor-grab gap-5 overflow-x-auto px-4 pb-6 active:cursor-grabbing sm:px-6 lg:px-10 [scrollbar-width:thin]"
        style={{ scrollPaddingLeft: "max(1rem, calc((100vw - 1440px)/2 + 2.5rem))" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        role="region"
        aria-label="Featured products carousel"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); nudge(1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); nudge(-1); }
        }}
      >
        {products.map((p) => (
          <div key={p.id} className="w-[240px] shrink-0 sm:w-[280px] lg:w-[300px]">
            <ProductCard product={p} compact />
          </div>
        ))}
        {/* end cap */}
        <div className="flex w-[200px] shrink-0 items-center justify-center sm:w-[240px]">
          <button
            type="button"
            onClick={() => {
              setFilterCategory("all");
              scrollToId("shop");
            }}
            className="group flex flex-col items-center gap-4 text-center"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-paper/30 text-paper transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
              <ArrowRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
            <span className="ph-label text-[10px] text-paper/70 transition-colors group-hover:text-accent">
              View all {`14`} styles
            </span>
          </button>
        </div>
      </div>

      {/* progress */}
      <div className="mx-auto mt-4 max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-4">
          <Streak className="h-3 w-5" />
          <div className="h-0.5 flex-1 overflow-hidden rounded-full bg-paper/15">
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-200"
              style={{ width: `${Math.max(8, progress * 100)}%` }}
            />
          </div>
          <span className="ph-label text-[9px] text-paper/50">
            {Math.round(progress * 100)}%
          </span>
        </div>
      </div>
    </section>
  );
}
