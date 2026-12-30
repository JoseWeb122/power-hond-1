import { useRef } from "react";
import { ArrowRight, ArrowDown, ShoppingBag } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useShop } from "../lib/shop";
import { useGsap, scrollToId } from "../lib/anim";

gsap.registerPlugin(ScrollTrigger);
import { garmentUrl, PHOTOS, money, productById } from "../data/catalog";
import { GarmentImg, Streak } from "./ui";

const HERO_TEE = productById("tee-1")!;
const heroSrc = garmentUrl(8577195, "Red Frost", "zoom");

const MARQUEE = ["Ski Hard", "Laugh Often", "Chase Powder", "First Chair", "Deep Turns", "Good Times"];

export default function Hero() {
  const root = useRef<HTMLElement | null>(null);
  const { openQuickView, setFilterCategory } = useShop();

  useGsap(root, (ctx) => {
    const q = gsap.utils.selector(ctx.scope);
    const tl = ctx.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(q(".hero-kicker"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7 }, 0.15)
      .fromTo(
        q(".hero-line > span"),
        { yPercent: 115, rotate: 4 },
        { yPercent: 0, rotate: 0, duration: 1.05, stagger: 0.14, ease: "power4.out" },
        0.25
      )
      .fromTo(q(".hero-copy"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.8 }, 0.75)
      .fromTo(
        q(".hero-cta"),
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.12 },
        0.9
      )
      .fromTo(q(".hero-meta"), { opacity: 0 }, { opacity: 1, duration: 0.8 }, 1.1)
      .fromTo(
        q(".hero-tee"),
        { opacity: 0, scale: 0.82, y: 60, rotate: -6 },
        { opacity: 1, scale: 1, y: 0, rotate: -2, duration: 1.3, ease: "power4.out" },
        0.55
      )
      .fromTo(q(".hero-sun"), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 1, ease: "back.out(1.6)" }, 0.4)
      .fromTo(q(".hero-tag"), { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.7 }, 1.25)
      .fromTo(q(".hero-photo"), { scale: 1.18 }, { scale: 1, duration: 2.2, ease: "power2.out" }, 0);

    /* scroll parallax — background drifts slower, tee floats up, copy fades */
    const bg = q(".hero-photo")[0] as HTMLElement | undefined;
    const tee = q(".hero-tee-wrap")[0] as HTMLElement | undefined;
    const content = q(".hero-content")[0] as HTMLElement | undefined;
    const trigger = ctx.scope as HTMLElement;
    if (bg) {
      ScrollTrigger.create({
        trigger,
        start: "top top",
        end: "bottom top",
        scrub: true,
        animation: gsap.fromTo(bg, { yPercent: 0 }, { yPercent: 14, ease: "none" }),
      });
    }
    if (tee) {
      ScrollTrigger.create({
        trigger,
        start: "top top",
        end: "bottom top",
        scrub: true,
        animation: gsap.fromTo(tee, { y: 0 }, { y: -90, ease: "none" }),
      });
    }
    if (content) {
      ScrollTrigger.create({
        trigger,
        start: "top top",
        end: "bottom top",
        scrub: true,
        animation: gsap.fromTo(content, { opacity: 1 }, { opacity: 0.15, ease: "none" }),
      });
    }
  });

  const shopAll = () => {
    setFilterCategory("all");
    scrollToId("shop");
  };
  const exploreDesigns = () => scrollToId("featured");

  return (
    <section ref={root} id="home" className="relative overflow-hidden bg-deep">
      {/* Cinematic photograph */}
      <div className="absolute inset-0">
        <div className="hero-photo absolute inset-[-6%] will-change-transform">
          <img
            src={PHOTOS.hero.src}
            alt={PHOTOS.hero.alt}
            className="h-full w-full object-cover"
            style={{ objectPosition: PHOTOS.hero.focus }}
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="ph-veil absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep via-transparent to-deep/30" />
        {/* grain */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      <div className="relative mx-auto grid min-h-[92svh] max-w-[1440px] grid-cols-1 items-center gap-10 px-4 pb-28 pt-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6 lg:px-10 lg:pb-32 lg:pt-20">
        {/* Copy */}
        <div className="hero-content relative z-10 max-w-2xl">
          <p className="hero-kicker ph-label mb-6 flex items-center gap-3 text-sun">
            <Streak className="h-3.5 w-6" />
            Ski-inspired apparel
            <span className="hidden h-px w-16 bg-sun/50 sm:block" />
            <span className="hidden text-paper/60 sm:inline">Est. for the mountain life</span>
          </p>

          <h1 className="ph-display text-paper text-[clamp(3.6rem,10.5vw,9rem)]">
            <span className="hero-line block overflow-hidden pb-1">
              <span className="block will-change-transform">Gear Up.</span>
            </span>
            <span className="hero-line block overflow-hidden pb-2">
              <span className="block will-change-transform text-accent">
                Stand Out.
                <Streak className="ml-4 inline-block h-[0.32em] w-[0.9em] align-baseline" />
              </span>
            </span>
          </h1>

          <p className="hero-copy mt-7 max-w-xl text-base leading-relaxed text-paper/85 sm:text-lg">
            Explore the Powder Hound collection. Everyday comfort, distinctive designs, and
            apparel made to express your style.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button type="button" className="hero-cta ph-btn ph-btn-solid group" onClick={shopAll}>
              Shop the Collection
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              className="hero-cta ph-btn ph-btn-outline text-paper"
              onClick={exploreDesigns}
            >
              Explore Our Designs
            </button>
          </div>

          <div className="hero-meta mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-paper/70">
            {[
              ["12", "Graphic tees"],
              ["100%", "Ringspun cotton options"],
              ["7–10", "Days made to order"],
            ].map(([n, label]) => (
              <div key={label} className="flex items-baseline gap-2.5">
                <span className="ph-display text-2xl text-paper">{n}</span>
                <span className="ph-label text-[10px] text-paper/60">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* The actual product — floating tee */}
        <div className="hero-tee-wrap relative z-10 mx-auto hidden w-full max-w-[480px] sm:block lg:max-w-none">
          <div className="relative">
            <div className="hero-sun absolute left-1/2 top-1/2 -z-10 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/90" />
            <div className="absolute left-1/2 top-1/2 -z-10 h-[96%] w-[96%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-paper/25" />
            <div className="hero-tee animate-float will-change-transform">
              <GarmentImg
                src={heroSrc}
                alt="Alpine Logo Tee in Red Frost — the original Powder Hound T-shirt"
                hex="#c04c50"
                eager
                className="drop-shadow-[0_40px_60px_rgb(0_0_0/0.45)]"
                imgClassName="object-contain"
              />
            </div>

            {/* Shoppable tag */}
            <button
              type="button"
              onClick={() => openQuickView(HERO_TEE)}
              className="hero-tag group absolute -bottom-2 left-1/2 flex w-[min(20rem,90%)] -translate-x-1/2 cursor-pointer items-center gap-4 rounded-[3px] border border-line bg-paper p-4 text-left shadow-2xl transition-transform duration-300 hover:-translate-y-1 sm:left-auto sm:right-0 sm:translate-x-0"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-ink">
                <ShoppingBag className="h-5 w-5" strokeWidth={2.4} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="ph-label block text-[9px] text-accent">The original tee</span>
                <span className="block truncate text-sm font-bold text-ink">{HERO_TEE.name}</span>
                <span className="text-xs font-semibold text-muted">{money(HERO_TEE.price)} · 9 colors</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-ink transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Photo caption + scroll cue */}
      <div className="pointer-events-none absolute bottom-24 right-6 hidden items-center gap-3 lg:flex">
        <span className="ph-label text-[9px] text-paper/55">{PHOTOS.hero.alt}</span>
      </div>
      <button
        type="button"
        onClick={() => scrollToId("shop")}
        className="ph-label absolute bottom-24 left-1/2 z-10 hidden -translate-x-1/2 cursor-pointer items-center gap-2 text-[10px] text-paper/60 transition-colors hover:text-paper lg:flex"
        aria-label="Scroll to the collection"
      >
        Scroll <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </button>

      {/* Marquee */}
      <div className="absolute inset-x-0 bottom-0 z-10 overflow-hidden border-t border-ink/20 bg-accent py-3.5">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap will-change-transform">
          {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((word, i) => (
            <span key={i} className="ph-display flex items-center gap-8 text-xl text-ink">
              {word}
              <Streak className="h-3 w-5 text-ink/70" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}


