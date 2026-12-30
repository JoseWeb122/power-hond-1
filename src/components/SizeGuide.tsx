import { useEffect, useState } from "react";
import { X, Ruler } from "lucide-react";
import { cn } from "../utils/cn";
import { TEE_SIZES, LS_SIZES, money } from "../data/catalog";
import { useShop, useScrollLock } from "../lib/shop";
import { Streak } from "./ui";

export default function SizeGuide() {
  const { sizeGuideOpen, closeSizeGuide } = useShop();
  const [tab, setTab] = useState<"tee" | "ls">("tee");
  useScrollLock(sizeGuideOpen);

  useEffect(() => {
    if (!sizeGuideOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSizeGuide();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sizeGuideOpen, closeSizeGuide]);

  if (!sizeGuideOpen) return null;

  return (
    <div className="fixed inset-0 z-[85] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label="Size guide">
      <div className="absolute inset-0 bg-ink/70 backdrop-blur-sm" onClick={closeSizeGuide} aria-hidden="true" />
      <div className="relative max-h-[92svh] w-full max-w-2xl overflow-y-auto rounded-t-[6px] bg-paper p-6 shadow-2xl sm:rounded-[6px] sm:p-9">
        <button type="button" className="ph-icon-btn absolute right-3 top-3 text-ink" onClick={closeSizeGuide} aria-label="Close size guide">
          <X className="h-5 w-5" />
        </button>
        <p className="ph-label mb-2 flex items-center gap-2.5 text-[10px] text-accent">
          <Streak className="h-3 w-5" /> Find your fit
        </p>
        <h2 className="ph-display flex items-center gap-3 text-3xl text-ink sm:text-4xl">
          <Ruler className="h-7 w-7 text-accent" /> Size Guide
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Measurements in inches, body chest unless noted. Both garments are unisex. Every piece
          is made to order — pick the size that matches your chest measurement.
        </p>

        <div className="mt-6 flex gap-2">
          {([["tee", "Graphic Tees · Tri-Blend"], ["ls", "Long-Sleeve · Ringspun Cotton"]] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              aria-pressed={tab === id}
              className={cn(
                "ph-chip",
                tab === id ? "border-ink bg-ink text-paper" : "border-line text-ink/70 hover:border-ink"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-5 overflow-x-auto rounded-[3px] border border-line">
          {tab === "tee" ? (
            <table className="w-full min-w-[420px] text-left text-sm">
              <thead>
                <tr className="bg-ink text-paper">
                  <th className="ph-label px-4 py-3 text-[9px]">Size</th>
                  <th className="ph-label px-4 py-3 text-[9px]">Chest</th>
                  <th className="ph-label px-4 py-3 text-[9px]">Body Length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {TEE_SIZES.map((s, i) => (
                  <tr key={s.label} className={i % 2 ? "bg-snow" : "bg-paper"}>
                    <td className="px-4 py-3 font-bold text-ink">{s.label}</td>
                    <td className="px-4 py-3 text-muted">{s.chest}</td>
                    <td className="px-4 py-3 text-muted">{s.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="bg-ink text-paper">
                  <th className="ph-label px-4 py-3 text-[9px]">Size</th>
                  <th className="ph-label px-4 py-3 text-[9px]">Chest</th>
                  <th className="ph-label px-4 py-3 text-[9px]">Waist</th>
                  <th className="ph-label px-4 py-3 text-[9px]">Sleeve</th>
                  <th className="ph-label px-4 py-3 text-[9px]">Neck</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {LS_SIZES.map((s, i) => (
                  <tr key={s.label} className={i % 2 ? "bg-snow" : "bg-paper"}>
                    <td className="px-4 py-3 font-bold text-ink">
                      {s.label}
                      {s.surcharge > 0 && (
                        <span className="block text-[9px] font-semibold text-accent">+{money(s.surcharge)}</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-muted">{s.chest}</td>
                    <td className="px-4 py-3 text-muted">{s.waist}</td>
                    <td className="px-4 py-3 text-muted">{s.sleeve}</td>
                    <td className="px-4 py-3 text-muted">{s.neck}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted">
          {tab === "tee"
            ? "District Perfect Tri DTG Tee — soft 4.9 oz tri-blend, regular fit, shoulder-to-shoulder taping."
            : "Comfort Colors Ringspun Long Sleeve — unisex, pre-shrunk, 100% ringspun cotton. 2XL and 3XL carry a small size surcharge shown at selection."}
        </p>
      </div>
    </div>
  );
}
