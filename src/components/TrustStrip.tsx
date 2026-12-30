import { ShieldCheck, Shirt, PackageCheck, Headphones } from "lucide-react";
import { BRAND } from "../data/catalog";
import { useReveal } from "../lib/anim";
import { useRef } from "react";

const ITEMS = [
  { icon: ShieldCheck, title: "Secure Shopping", sub: "Checkout through the original Powder Hound store" },
  { icon: Shirt, title: "Quality Apparel", sub: "Tri-blend tees & pre-shrunk ringspun cotton" },
  { icon: PackageCheck, title: "Easy Ordering", sub: "Made to order — allow 7–10 days to ship" },
  { icon: Headphones, title: "Customer Support", sub: "Real people, email & phone, ready to help" },
];

export default function TrustStrip() {
  const root = useRef<HTMLElement | null>(null);
  useReveal(root);
  return (
    <section ref={root} aria-label="Shopping benefits" className="border-y border-line bg-paper">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-line px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:divide-x lg:px-10">
        {ITEMS.map(({ icon: Icon, title, sub }, i) => (
          <div
            key={title}
            className="flex items-start gap-4 py-6 sm:px-6 sm:py-7 lg:first:pl-0 lg:last:pr-0"
            data-reveal
            data-reveal-delay={String(i * 0.07)}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] border border-line bg-snow text-accent">
              <Icon className="h-5 w-5" strokeWidth={2.1} />
            </span>
            <div>
              <h3 className="ph-label text-[10px] text-ink">{title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">{sub}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="border-t border-line bg-snow py-2.5 text-center text-[11px] text-muted">
        {BRAND.madeToOrder} · {BRAND.returns}
      </p>
    </section>
  );
}
