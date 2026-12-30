import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Run a GSAP context scoped to a ref, with automatic cleanup.
 * Skips entirely when the user prefers reduced motion (elements stay visible).
 */
export function useGsap(
  scope: React.RefObject<HTMLElement | null>,
  setup: (ctx: gsap.Context) => void,
  deps: React.DependencyList = []
) {
  useEffect(() => {
    const el = scope.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => setup(ctx), el);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Reveal children marked [data-reveal] as they enter the viewport. */
export function useReveal(scope: React.RefObject<HTMLElement | null>, deps: React.DependencyList = []) {
  useGsap(
    scope,
    (ctx) => {
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]", ctx.scope);
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            delay: Number(item.dataset.revealDelay || 0),
            scrollTrigger: {
              trigger: item,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    },
    deps
  );
}

/** Stagger a grid of product cards when the section scrolls in. */
export function useCardStagger(scope: React.RefObject<HTMLElement | null>, selector: string, deps: React.DependencyList = []) {
  useGsap(
    scope,
    (ctx) => {
      const cards = gsap.utils.toArray<HTMLElement>(selector, ctx.scope);
      if (!cards.length) return;
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: { trigger: cards[0], start: "top 92%", once: true },
        }
      );
    },
    deps
  );
}

/** Smooth-scroll to an element id (respects reduced motion). */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
}
