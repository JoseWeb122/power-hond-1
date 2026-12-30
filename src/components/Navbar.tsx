import { useEffect, useState } from "react";
import { Menu, X, ShoppingBag, Search, Ruler } from "lucide-react";
import { cn } from "../utils/cn";
import { useShop } from "../lib/shop";
import { scrollToId } from "../lib/anim";
import { Wordmark, Streak } from "./ui";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "shop", label: "Shop All" },
  { id: "tees", label: "T-Shirts" },
  { id: "longsleeve", label: "Long-Sleeve" },
  { id: "hoodies", label: "Hoodies" },
  { id: "about", label: "About" },
];

export default function Navbar() {
  const { bagCount, openBag, openSizeGuide, focusSearch, setFilterCategory } = useShop();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [bump, setBump] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* active section tracking */
  useEffect(() => {
    const ids = LINKS.map((l) => l.id);
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  /* bag count bump */
  useEffect(() => {
    if (bagCount === 0) return;
    setBump(true);
    const t = window.setTimeout(() => setBump(false), 400);
    return () => window.clearTimeout(t);
  }, [bagCount]);

  const go = (id: string) => {
    setMenuOpen(false);
    if (id === "tees" || id === "longsleeve" || id === "hoodies") {
      setFilterCategory(id);
      scrollToId("shop");
      return;
    }
    scrollToId(id);
  };

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      {/* Announcement bar */}
      <div
        className={cn(
          "relative z-50 overflow-hidden bg-ink text-paper transition-all duration-500",
          scrolled ? "max-h-0" : "max-h-10"
        )}
      >
        <p className="ph-label flex items-center justify-center gap-3 px-4 py-2.5 text-center text-[10px] text-paper/85">
          <Streak className="h-2.5 w-4" />
          Made to order — allow 7–10 days to ship. Ski hard. Laugh often. Chase powder.
          <Streak className="h-2.5 w-4" />
        </p>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-all duration-500",
          scrolled
            ? "border-line bg-paper/95 shadow-[0_10px_30px_-18px_rgb(16_24_32/0.35)] backdrop-blur-md"
            : "border-transparent bg-paper"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 transition-all duration-500 sm:px-6 lg:px-10",
            scrolled ? "h-16" : "h-20"
          )}
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              go("home");
            }}
            className="shrink-0"
            aria-label="Powder Hound Apparel — home"
          >
            <Wordmark crestClass={cn("transition-all duration-500", scrolled ? "h-6" : "h-8")} />
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.id);
                }}
                className={cn(
                  "ph-label relative rounded-[3px] px-3.5 py-2.5 transition-colors",
                  active === l.id ? "text-accent" : "text-ink/75 hover:text-ink"
                )}
                aria-current={active === l.id ? "page" : undefined}
              >
                {l.label}
                <span
                  className={cn(
                    "absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left bg-accent transition-transform duration-300",
                    active === l.id ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <button
              type="button"
              className="ph-icon-btn text-ink"
              aria-label="Search products"
              onClick={focusSearch}
            >
              <Search className="h-5 w-5" strokeWidth={2.2} />
            </button>
            <button
              type="button"
              className="ph-icon-btn hidden text-ink sm:inline-flex"
              aria-label="Open size guide"
              onClick={openSizeGuide}
            >
              <Ruler className="h-5 w-5" strokeWidth={2.2} />
            </button>
            <button
              type="button"
              className="ph-icon-btn text-ink"
              aria-label={`Open shopping bag, ${bagCount} item${bagCount === 1 ? "" : "s"}`}
              onClick={openBag}
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={2.2} />
              <span
                className={cn(
                  "absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-extrabold text-ink transition-transform duration-300",
                  bump && "scale-125"
                )}
              >
                {bagCount}
              </span>
            </button>
            <button
              type="button"
              className="ph-icon-btn text-ink lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-[60] lg:hidden",
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
        aria-hidden={!menuOpen}
      >
        <div
          className={cn(
            "absolute inset-0 bg-ink/60 backdrop-blur-sm transition-opacity duration-300",
            menuOpen ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={cn(
            "absolute right-0 top-0 flex h-full w-[min(22rem,88vw)] flex-col bg-ink text-paper shadow-2xl transition-transform duration-500 [transition-timing-function:cubic-bezier(.19,.8,.3,1)]",
            menuOpen ? "translate-x-0" : "translate-x-full"
          )}
          role="dialog"
          aria-label="Menu"
        >
          <div className="flex items-center justify-between border-b border-paper/10 px-6 py-5">
            <Wordmark light crestClass="h-7" />
            <button
              type="button"
              className="ph-icon-btn text-paper"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-6 py-6" aria-label="Mobile">
            <ul className="space-y-1">
              {LINKS.map((l, i) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      go(l.id);
                    }}
                    className={cn(
                      "ph-display flex items-center justify-between border-b border-paper/10 py-4 text-3xl transition-colors",
                      active === l.id ? "text-accent" : "text-paper hover:text-accent"
                    )}
                    style={{ transitionDelay: `${i * 30}ms` }}
                  >
                    {l.label}
                    <span className="font-sans text-xs font-bold tracking-widest text-paper/40">
                      0{i + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <button
                type="button"
                className="ph-btn ph-btn-solid w-full"
                onClick={() => {
                  setMenuOpen(false);
                  focusSearch();
                }}
              >
                <Search className="h-4 w-4" /> Search the collection
              </button>
              <button
                type="button"
                className="ph-btn ph-btn-outline w-full text-paper"
                onClick={() => {
                  setMenuOpen(false);
                  openSizeGuide();
                }}
              >
                <Ruler className="h-4 w-4" /> Size guide
              </button>
            </div>
          </nav>
          <p className="ph-label border-t border-paper/10 px-6 py-5 text-[10px] text-paper/50">
            Ski hard. Laugh often. Chase powder.
          </p>
        </div>
      </div>
    </>
  );
}
