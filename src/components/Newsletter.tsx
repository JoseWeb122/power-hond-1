import { useState } from "react";
import { Mail, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { useReveal } from "../lib/anim";
import { useRef } from "react";
import { Streak } from "./ui";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Newsletter() {
  const root = useRef<HTMLElement | null>(null);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  useReveal(root);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!value) {
      setState("error");
      setMessage("Enter your email address to join the pack.");
      return;
    }
    if (!EMAIL_RE.test(value)) {
      setState("error");
      setMessage("That email doesn't look right — double-check the format.");
      return;
    }
    setState("loading");
    setMessage("");
    window.setTimeout(() => {
      setState("success");
      setMessage("You're in the pack. New designs, first tracks — straight to your inbox.");
    }, 900);
  };

  return (
    <section ref={root} id="newsletter" className="relative overflow-hidden bg-deep py-20 text-paper sm:py-28">
      {/* ambient sun */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-royal/20 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-55deg, transparent 0 34px, rgb(255 255 255 / 0.05) 34px 35px)",
        }}
      />

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="ph-label mb-4 flex items-center justify-center gap-3 text-sun" data-reveal>
          <Streak className="h-3 w-5" /> The powder report <Streak className="h-3 w-5" />
        </p>
        <h2 className="ph-display text-[clamp(2.8rem,7vw,5.5rem)] text-paper" data-reveal>
          Join the <span className="text-accent">pack.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-paper/75" data-reveal>
          New designs, restocks and first-track energy — one email when there's something worth
          chasing. No noise, unsubscribe anytime.
        </p>

        {state === "success" ? (
          <div
            className="mx-auto mt-9 flex max-w-xl items-center gap-4 rounded-[3px] border border-success/40 bg-success/15 p-5 text-left"
            role="status"
            data-reveal
          >
            <CheckCircle2 className="h-8 w-8 shrink-0 text-success" />
            <div>
              <p className="font-bold text-paper">{message}</p>
              <p className="mt-1 text-xs text-paper/60">
                Simulated signup for this demo — no email was sent or stored.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="mx-auto mt-9 max-w-xl" noValidate data-reveal>
            <div className="flex flex-col gap-3 sm:flex-row">
              <label className="relative flex-1">
                <span className="sr-only">Email address</span>
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-paper/40" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (state === "error") setState("idle");
                  }}
                  placeholder="you@basecamp.com"
                  aria-invalid={state === "error"}
                  aria-describedby="newsletter-msg"
                  className="w-full rounded-[3px] border border-paper/25 bg-paper/10 py-4 pl-12 pr-4 text-sm text-paper placeholder:text-paper/40 transition-colors focus:border-accent focus:bg-paper/15 focus:outline-none"
                />
              </label>
              <button
                type="submit"
                className="ph-btn ph-btn-solid shrink-0"
                disabled={state === "loading"}
              >
                {state === "loading" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                {state === "loading" ? "Joining…" : "Subscribe"}
              </button>
            </div>
            <p
              id="newsletter-msg"
              role={state === "error" ? "alert" : "status"}
              className={`mt-3 flex items-center justify-center gap-2 text-xs ${
                state === "error" ? "text-danger" : "text-paper/50"
              }`}
            >
              {state === "error" && <AlertCircle className="h-3.5 w-3.5" />}
              {state === "error" ? message : "Simulated subscription — this demo never sends real email."}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
