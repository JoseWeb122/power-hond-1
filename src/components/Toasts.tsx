import { CheckCircle2, Info, AlertCircle, X } from "lucide-react";
import { cn } from "../utils/cn";
import { useShop } from "../lib/shop";
import { Streak } from "./ui";

export default function Toasts() {
  const { toasts, dismissToast, openBag } = useShop();
  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[100] flex w-[min(26rem,calc(100vw-2rem))] -translate-x-1/2 flex-col gap-2 sm:left-6 sm:translate-x-0">
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          className={cn(
            "pointer-events-auto flex items-center gap-3 rounded-[3px] border px-4 py-3.5 shadow-2xl backdrop-blur-md",
            "animate-[toast-in_0.4s_cubic-bezier(.19,.8,.3,1)]",
            t.tone === "success" && "border-success/30 bg-ink/95 text-paper",
            t.tone === "info" && "border-royal/40 bg-ink/95 text-paper",
            t.tone === "error" && "border-danger/40 bg-ink/95 text-paper"
          )}
        >
          {t.tone === "success" && <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />}
          {t.tone === "info" && <Info className="h-5 w-5 shrink-0 text-sun" />}
          {t.tone === "error" && <AlertCircle className="h-5 w-5 shrink-0 text-danger" />}
          <p className="flex-1 text-xs font-semibold leading-snug">{t.message}</p>
          {t.tone === "success" && (
            <button
              type="button"
              onClick={() => {
                dismissToast(t.id);
                openBag();
              }}
              className="ph-label shrink-0 cursor-pointer text-[9px] text-accent hover:text-sun"
            >
              View bag
            </button>
          )}
          <button
            type="button"
            onClick={() => dismissToast(t.id)}
            className="shrink-0 cursor-pointer text-paper/50 hover:text-paper"
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" />
          </button>
          <Streak className="hidden h-2.5 w-4 shrink-0 sm:block" />
        </div>
      ))}
    </div>
  );
}
