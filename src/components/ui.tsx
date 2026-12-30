import { useState } from "react";
import { cn } from "../utils/cn";

/* ——— Mountain crest with the orange sun (original brand mark) ——— */
export function Crest({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 76 44" className={className} aria-hidden="true">
      <circle cx="54" cy="11" r="9.2" fill="var(--color-accent)" />
      <path
        fill="currentColor"
        d="M0 41 31 2l12 15 6-6 27 30H61L49 22l-4 5-14-15-9 15 9-6-14 20H0Zm23 0 10-15 6 6 3-2 12 11H23Z"
      />
    </svg>
  );
}

/* ——— The /// streak motif ——— */
export function Streak({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 18" className={cn("ph-streak", className)} aria-hidden="true">
      <path d="M0 18 8 0h5L5 18zm9 0 8-18h5l-8 18zm9 0 8-18h4l-7 18z" fill="currentColor" />
    </svg>
  );
}

export function Wordmark({
  className,
  light = false,
  crestClass = "h-8",
}: {
  className?: string;
  light?: boolean;
  crestClass?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Crest className={cn(crestClass, "w-auto", light ? "text-paper" : "text-ink")} />
      <span
        className={cn(
          "ph-display text-[22px] leading-none tracking-tight sm:text-[26px]",
          light ? "text-paper" : "text-ink"
        )}
      >
        Powder Hound
      </span>
    </span>
  );
}

/* ——— Smart garment photo with graceful SVG fallback (like the original store) ——— */
function MockTee({ label, hex }: { label: string; hex: string }) {
  return (
    <svg viewBox="0 0 500 500" role="img" aria-label={label} className="h-full w-full">
      <rect width="500" height="500" fill="var(--color-tile)" />
      <path
        d="M191 26Q245 44 309 26L406 64Q417 69 424 92L487 205L403 250L368 189L374 463Q248 479 126 463L132 189L97 250L13 205L76 89Q83 70 94 64Z"
        fill={hex}
      />
      <path
        d="M191 26Q252 45 309 26Q296 77 250 77Q205 77 191 26ZM82 76Q122 126 132 189L125 463L126 463L132 189Q110 120 82 76Z"
        fill="rgb(0 0 0 / 0.14)"
      />
      <text
        x="250"
        y="255"
        textAnchor="middle"
        fontFamily="Inter, sans-serif"
        fontSize="17"
        fontWeight="700"
        letterSpacing="3"
        fill="rgb(255 255 255 / 0.85)"
      >
        CONCEPT MOCKUP
      </text>
    </svg>
  );
}

export function GarmentImg({
  src,
  alt,
  hex = "#c0c2c1",
  className,
  imgClassName,
  eager = false,
}: {
  src: string;
  alt: string;
  hex?: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  if (failed) {
    return (
      <span className={cn("block h-full w-full", className)}>
        <MockTee label={alt} hex={hex} />
      </span>
    );
  }
  return (
    <span className={cn("relative block h-full w-full overflow-hidden", className)}>
      {!loaded && (
        <span className="absolute inset-0 animate-pulse bg-frost" aria-hidden="true" />
      )}
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={cn(
          "relative h-full w-full object-contain transition-opacity duration-500",
          loaded ? "opacity-100" : "opacity-0",
          imgClassName
        )}
      />
    </span>
  );
}

/* ——— Section heading kit ——— */
export function SectionHead({
  kicker,
  title,
  right,
  light = false,
  className,
}: {
  kicker: string;
  title: string;
  right?: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-14",
        className
      )}
      data-reveal
    >
      <div>
        <p className={cn("ph-label mb-3 flex items-center gap-3", light ? "text-sun" : "text-accent")}>
          <Streak className="h-3 w-5" />
          {kicker}
        </p>
        <h2
          className={cn(
            "ph-display text-[clamp(2.4rem,5vw,4.2rem)]",
            light ? "text-paper" : "text-ink"
          )}
        >
          {title}
        </h2>
      </div>
      {right && <div className="pb-1">{right}</div>}
    </div>
  );
}

/* ——— Color swatch dot ——— */
export function Swatch({
  hex,
  name,
  active = false,
  onClick,
  size = "md",
}: {
  hex: string;
  name: string;
  active?: boolean;
  onClick?: () => void;
  size?: "sm" | "md" | "lg";
}) {
  const dims = size === "lg" ? "h-8 w-8" : size === "sm" ? "h-3.5 w-3.5" : "h-5 w-5";
  const Comp = onClick ? "button" : "span";
  return (
    <Comp
      {...(onClick
        ? {
            type: "button" as const,
            onClick,
            title: name,
            "aria-label": name,
            "aria-pressed": active,
          }
        : {})}
      className={cn(
        "inline-block shrink-0 rounded-full border transition-transform",
        dims,
        onClick && "cursor-pointer hover:scale-110",
        active ? "ring-2 ring-accent ring-offset-2 ring-offset-paper" : "ring-1 ring-black/10"
      )}
      style={{ backgroundColor: hex }}
    />
  );
}
