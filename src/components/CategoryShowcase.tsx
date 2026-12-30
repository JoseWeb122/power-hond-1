import { ArrowRight } from "lucide-react";
import { useShop } from "../lib/shop";
import { scrollToId } from "../lib/anim";
import { garmentUrl, PHOTOS, type Category } from "../data/catalog";
import { GarmentImg, SectionHead, Streak } from "./ui";

const CATS: {
  id: Category;
  title: string;
  kicker: string;
  blurb: string;
  count: string;
}[] = [
  {
    id: "tees",
    title: "Regular T-Shirts",
    kicker: "Short sleeve",
    blurb: "Ski-inspired graphics on a soft 4.9 oz tri-blend. Twelve designs, printed directly onto the fabric.",
    count: "12 designs · up to 14 colors",
  },
  {
    id: "longsleeve",
    title: "Long-Sleeve T-Shirts",
    kicker: "Comfort Colors",
    blurb: "Pre-shrunk, 100% ringspun cotton long sleeves for the hours after the last lift.",
    count: "2 colorway runs · 23 colors",
  },
  {
    id: "hoodies",
    title: "Hoodies",
    kicker: "Coming soon",
    blurb: "The upcoming collection. Reserved and clearly marked — real product details land here at launch.",
    count: "Placeholder · not yet published",
  },
];

export default function CategoryShowcase() {
  const { setFilterCategory } = useShop();
  const explore = (id: Category) => {
    setFilterCategory(id);
    scrollToId("shop");
  };

  return (
    <section id="categories" className="relative bg-snow py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHead
          kicker="Choose your layer"
          title="Shop by Category"
          right={
            <button type="button" className="ph-link text-ink" onClick={() => explore("tees")}>
              View everything <ArrowRight className="h-4 w-4" />
            </button>
          }
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {/* ——— T-Shirts: tall editorial product card ——— */}
          <article
            className="group relative flex min-h-[540px] flex-col overflow-hidden rounded-[3px] bg-ink text-paper lg:col-span-5 lg:row-span-2 lg:min-h-[680px]"
            data-reveal
          >
            <div className="absolute inset-0">
              <div className="absolute left-1/2 top-[38%] h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent transition-transform duration-700 [transition-timing-function:cubic-bezier(.19,.8,.3,1)] group-hover:scale-110" />
              <div className="absolute left-1/2 top-[38%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-paper/20" />
              <div className="absolute inset-x-0 top-6 mx-auto w-[78%] max-w-[360px] p-4 transition-transform duration-700 [transition-timing-function:cubic-bezier(.19,.8,.3,1)] group-hover:scale-[1.06] group-hover:-rotate-2">
                <GarmentImg
                  src={garmentUrl(1621843, "Black")}
                  alt="Powder Hound Icons Tee in Black"
                  hex="#1d1e21"
                  className="drop-shadow-[0_30px_40px_rgb(0_0_0/0.5)]"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
            </div>
            <div className="relative mt-auto p-7 sm:p-9">
              <p className="ph-label mb-3 flex items-center gap-2.5 text-sun">
                <Streak className="h-3 w-5" /> {CATS[0].kicker}
              </p>
              <h3 className="ph-display text-4xl sm:text-5xl">{CATS[0].title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-paper/75">{CATS[0].blurb}</p>
              <div className="mt-6 flex items-center justify-between gap-4">
                <span className="ph-label text-[9px] text-paper/55">{CATS[0].count}</span>
                <button
                  type="button"
                  onClick={() => explore("tees")}
                  className="ph-btn ph-btn-solid group/btn"
                >
                  Explore Collection
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          </article>

          {/* ——— Long-Sleeve: warm horizontal card ——— */}
          <article
            className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-[3px] border border-line bg-paper sm:flex-row lg:col-span-7"
            data-reveal
            data-reveal-delay="0.1"
          >
            <div className="relative flex flex-1 flex-col justify-center p-7 sm:p-9">
              <p className="ph-label mb-3 flex items-center gap-2.5 text-accent">
                <Streak className="h-3 w-5" /> {CATS[1].kicker}
              </p>
              <h3 className="ph-display text-3xl text-ink sm:text-4xl">{CATS[1].title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{CATS[1].blurb}</p>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => explore("longsleeve")}
                  className="ph-btn ph-btn-ink group/btn"
                >
                  Explore Collection
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </button>
                <span className="ph-label text-[9px] text-muted">{CATS[1].count}</span>
              </div>
            </div>
            <div
              className="relative flex h-56 items-center justify-center overflow-hidden sm:h-auto sm:w-[42%]"
              style={{ background: "radial-gradient(circle at 50% 45%, #f2b4a555, var(--color-tile) 75%)" }}
            >
              <div className="absolute right-6 top-6 h-20 w-20 rounded-full bg-accent/80" />
              <div className="w-[70%] max-w-[240px] p-3 transition-transform duration-700 [transition-timing-function:cubic-bezier(.19,.8,.3,1)] group-hover:scale-[1.08] group-hover:rotate-2">
                <GarmentImg
                  src={garmentUrl(4467938, "Terracotta")}
                  alt="Comfort Colors Ringspun Long Sleeve T-Shirt in Terracotta"
                  hex="#f2b4a5"
                  className="drop-shadow-[0_20px_28px_rgb(16_24_32/0.2)]"
                />
              </div>
            </div>
          </article>

          {/* ——— Hoodies: lifestyle horizontal card ——— */}
          <article
            className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-[3px] bg-deep text-paper sm:flex-row lg:col-span-7"
            data-reveal
            data-reveal-delay="0.15"
          >
            <div className="relative h-56 overflow-hidden sm:h-auto sm:w-[42%]">
              <img
                src={PHOTOS.dog.src}
                alt={PHOTOS.dog.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 [transition-timing-function:cubic-bezier(.19,.8,.3,1)] group-hover:scale-[1.07]"
                style={{ objectPosition: PHOTOS.dog.focus }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-deep/60" />
              <span className="ph-label absolute left-4 top-4 rounded-[3px] bg-accent px-2.5 py-1.5 text-[9px] text-ink">
                Coming soon
              </span>
            </div>
            <div className="relative flex flex-1 flex-col justify-center p-7 sm:p-9">
              <p className="ph-label mb-3 flex items-center gap-2.5 text-sun">
                <Streak className="h-3 w-5" /> {CATS[2].kicker}
              </p>
              <h3 className="ph-display text-3xl sm:text-4xl">{CATS[2].title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-paper/70">{CATS[2].blurb}</p>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => explore("hoodies")}
                  className="ph-btn ph-btn-outline text-paper group/btn"
                >
                  Explore Collection
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </button>
                <span className="ph-label text-[9px] text-paper/50">{CATS[2].count}</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
