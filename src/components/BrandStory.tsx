import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mountain, Sun, Dog } from "lucide-react";
import { BRAND, PHOTOS } from "../data/catalog";
import { useGsap, useReveal } from "../lib/anim";
import { Streak } from "./ui";

gsap.registerPlugin(ScrollTrigger);

export default function BrandStory() {
  const root = useRef<HTMLElement | null>(null);
  useReveal(root);

  useGsap(root, (ctx) => {
    const q = gsap.utils.selector(ctx.scope);
    const img = q(".story-img")[0] as HTMLElement | undefined;
    const dog = q(".story-dog")[0] as HTMLElement | undefined;
    if (img) {
      ScrollTrigger.create({
        trigger: ctx.scope,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        animation: gsap.fromTo(img, { yPercent: -6 }, { yPercent: 8, ease: "none" }),
      });
    }
    if (dog) {
      ScrollTrigger.create({
        trigger: ctx.scope,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        animation: gsap.fromTo(dog, { yPercent: 10 }, { yPercent: -10, ease: "none" }),
      });
    }
  });

  return (
    <section ref={root} id="about" className="relative overflow-hidden bg-paper py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-10">
        {/* Editorial imagery — sticky column */}
        <div className="relative lg:sticky lg:top-28 lg:self-start">
          <div className="relative overflow-hidden rounded-[3px] bg-tile">
            <div className="story-img relative aspect-[4/5] overflow-hidden will-change-transform">
              <img
                src={PHOTOS.uphill.src}
                alt={PHOTOS.uphill.alt}
                loading="lazy"
                className="h-full w-full object-cover"
                style={{ objectPosition: PHOTOS.uphill.focus }}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
            <p className="ph-label absolute bottom-5 left-5 text-[9px] text-paper/85">
              {PHOTOS.uphill.alt}
            </p>
          </div>

          {/* overlapping dog snapshot */}
          <div className="story-dog absolute -bottom-10 -right-3 w-[46%] max-w-[240px] rotate-3 overflow-hidden rounded-[3px] border-4 border-paper shadow-2xl sm:-right-8 will-change-transform">
            <img
              src={PHOTOS.dog.src}
              alt={PHOTOS.dog.alt}
              loading="lazy"
              className="aspect-square w-full object-cover"
              style={{ objectPosition: PHOTOS.dog.focus }}
            />
            <p className="ph-label absolute bottom-2 left-2 rounded-[2px] bg-ink/80 px-2 py-1 text-[8px] text-sun">
              The original powder hound
            </p>
          </div>

          <div className="mt-16 flex items-center gap-3 lg:mt-14">
            <Streak className="h-4 w-6" />
            <p className="ph-label text-[10px] text-muted">Chasing first tracks since the first chair</p>
          </div>
        </div>

        {/* Authentic brand copy */}
        <div className="max-w-2xl">
          <p className="ph-label mb-4 flex items-center gap-3 text-accent" data-reveal>
            <Streak className="h-3 w-5" /> Our story
          </p>
          <h2 className="ph-display text-[clamp(2.6rem,5.5vw,4.6rem)] text-ink" data-reveal>
            Life is better<br />
            <span className="text-accent">on the mountain.</span>
          </h2>
          <p className="mt-6 text-lg font-semibold leading-relaxed text-ink/85" data-reveal>
            {BRAND.lead}
          </p>

          <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-muted">
            {BRAND.paragraphs.map((p, i) => (
              <p key={i} data-reveal data-reveal-delay={String(i * 0.06)}>
                {p}
              </p>
            ))}
          </div>

          {/* brand pillars — factual, from the published catalog */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3" data-reveal>
            {[
              { icon: Mountain, n: "12", label: "Ski-inspired graphic tees", sub: "Printed directly onto a soft tri-blend" },
              { icon: Sun, n: "23", label: "Long-sleeve colors", sub: "Pre-shrunk 100% ringspun cotton" },
              { icon: Dog, n: "1", label: "Original powder hound", sub: "Ski hard. Laugh often. Chase powder." },
            ].map(({ icon: Icon, n, label, sub }) => (
              <div key={label} className="ph-card p-5">
                <Icon className="mb-3 h-5 w-5 text-accent" strokeWidth={2.2} />
                <p className="ph-display text-3xl text-ink">{n}</p>
                <p className="mt-1 text-[13px] font-bold text-ink">{label}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{sub}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center gap-4 border-l-4 border-accent pl-5" data-reveal>
            <p className="ph-display text-2xl text-ink sm:text-3xl">{BRAND.pullquote}</p>
          </div>
          <p className="ph-label mt-6 text-[9px] text-muted" data-reveal>
            {BRAND.tagline}
          </p>
        </div>
      </div>
    </section>
  );
}
