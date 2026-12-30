import { ArrowUpRight, Mail, Phone, Ruler, Search, ExternalLink } from "lucide-react";
import { BRAND, CONTACT_EMAIL, CONTACT_PHONE, ORIGINAL_STORE } from "../data/catalog";
import { useShop } from "../lib/shop";
import { scrollToId } from "../lib/anim";
import { Wordmark, Streak, Crest } from "./ui";

export default function Footer() {
  const { setFilterCategory, openSizeGuide, focusSearch } = useShop();

  const shopLink = (cat: "all" | "tees" | "longsleeve" | "hoodies") => {
    setFilterCategory(cat);
    scrollToId("shop");
  };

  return (
    <footer className="bg-ink text-paper">
      {/* top */}
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          {/* brand */}
          <div>
            <Wordmark light crestClass="h-9" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-paper/65">
              Ski-inspired apparel for those who spend their winters chasing snow and their
              summers dreaming about the next powder day.
            </p>
            <p className="ph-display mt-6 text-xl text-accent">{BRAND.tagline}</p>
            <div className="mt-6 flex items-center gap-2 text-paper/40">
              <Crest className="h-5 w-auto" />
              <Streak className="h-3 w-5" />
              <span className="ph-label text-[9px]">Est. for the mountain life</span>
            </div>
          </div>

          {/* collections */}
          <nav aria-label="Collections">
            <h3 className="ph-label mb-5 text-[10px] text-sun">Collections</h3>
            <ul className="space-y-3">
              {[
                { label: "Shop All", act: () => shopLink("all") },
                { label: "Regular T-Shirts", act: () => shopLink("tees") },
                { label: "Long-Sleeve T-Shirts", act: () => shopLink("longsleeve") },
                { label: "Hoodies · Coming Soon", act: () => shopLink("hoodies") },
                { label: "Featured Designs", act: () => scrollToId("featured") },
              ].map((l) => (
                <li key={l.label}>
                  <button
                    type="button"
                    onClick={l.act}
                    className="group inline-flex cursor-pointer items-center gap-2 text-sm text-paper/70 transition-colors hover:text-accent"
                  >
                    <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-4" />
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* explore */}
          <nav aria-label="Explore">
            <h3 className="ph-label mb-5 text-[10px] text-sun">Explore</h3>
            <ul className="space-y-3">
              <li>
                <button type="button" onClick={() => scrollToId("about")} className="group inline-flex cursor-pointer items-center gap-2 text-sm text-paper/70 transition-colors hover:text-accent">
                  <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-4" />
                  Our Story
                </button>
              </li>
              <li>
                <button type="button" onClick={openSizeGuide} className="group inline-flex cursor-pointer items-center gap-2 text-sm text-paper/70 transition-colors hover:text-accent">
                  <Ruler className="h-3.5 w-3.5" /> Size Guide
                </button>
              </li>
              <li>
                <button type="button" onClick={focusSearch} className="group inline-flex cursor-pointer items-center gap-2 text-sm text-paper/70 transition-colors hover:text-accent">
                  <Search className="h-3.5 w-3.5" /> Search the Collection
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToId("newsletter")} className="group inline-flex cursor-pointer items-center gap-2 text-sm text-paper/70 transition-colors hover:text-accent">
                  <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-4" />
                  The Powder Report
                </button>
              </li>
              <li>
                <a
                  href={ORIGINAL_STORE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm text-paper/70 transition-colors hover:text-accent"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Original Store
                </a>
              </li>
            </ul>
          </nav>

          {/* contact */}
          <div>
            <h3 className="ph-label mb-5 text-[10px] text-sun">Contact</h3>
            <ul className="space-y-4 text-sm text-paper/70">
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="group inline-flex items-center gap-3 transition-colors hover:text-accent">
                  <span className="flex h-9 w-9 items-center justify-center rounded-[3px] border border-paper/20 group-hover:border-accent">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[10px] uppercase tracking-widest text-paper/45">Email</span>
                    {CONTACT_EMAIL}
                  </span>
                </a>
              </li>
              <li>
                <a href="tel:+19085071678" className="group inline-flex items-center gap-3 transition-colors hover:text-accent">
                  <span className="flex h-9 w-9 items-center justify-center rounded-[3px] border border-paper/20 group-hover:border-accent">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[10px] uppercase tracking-widest text-paper/45">Call Jim</span>
                    +1 {CONTACT_PHONE}
                  </span>
                </a>
              </li>
            </ul>
            <div className="mt-6 rounded-[3px] border border-paper/15 bg-paper/5 p-4">
              <p className="ph-label text-[9px] text-sun">Made to order</p>
              <p className="mt-1.5 text-xs leading-relaxed text-paper/60">
                {BRAND.madeToOrder} {BRAND.returns}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* bottom bar */}
      <div className="border-t border-paper/10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-4 py-6 text-center sm:flex-row sm:px-6 sm:text-left lg:px-10">
          <p className="text-xs text-paper/50">
            © {new Date().getFullYear()} Powder Hound Apparel · Storefront concept. All items made to order.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={ORIGINAL_STORE}
              target="_blank"
              rel="noopener noreferrer"
              className="ph-link text-[10px] text-paper/60 hover:text-accent"
            >
              Visit original store <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => scrollToId("home")}
              className="ph-link text-[10px] text-paper/60 hover:text-accent"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
