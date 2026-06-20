import { Check } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { TIERS } from "@/data"
import { cn } from "@/lib/utils"

export function Pricing() {
  return (
    <section id="buy" className="scroll-mt-24 border-t border-white/10 bg-card/30 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <FadeUp>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-volt">
              Pick your pair
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Built for every <span className="font-serif italic text-volt">finish line</span>.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Free shipping, free 30-day returns, and a comfort guarantee on
              every tier.
            </p>
          </div>
        </FadeUp>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {TIERS.map((t, i) => (
            <FadeUp key={t.name} delay={i * 0.08}>
              <div
                className={cn(
                  "flex h-full flex-col rounded-3xl border p-8 transition-transform",
                  t.featured
                    ? "border-volt bg-gradient-to-b from-volt/10 to-card shadow-2xl shadow-volt/10 lg:-translate-y-3"
                    : "border-white/10 bg-card hover:-translate-y-1"
                )}
              >
                {t.featured && (
                  <span className="mb-4 inline-flex w-fit rounded-full bg-volt px-3 py-1 text-xs font-bold text-[#08080a]">
                    MOST POPULAR
                  </span>
                )}
                <h3 className="text-xl font-bold">{t.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t.tagline}</p>
                <div className="mt-5 flex items-end gap-1">
                  <span className="text-5xl font-extrabold tracking-tight">${t.price}</span>
                  <span className="mb-1 text-sm text-muted-foreground">/ pair</span>
                </div>

                <ul className="mt-7 flex-1 space-y-3">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <Check className={cn("mt-0.5 size-4 shrink-0", t.featured ? "text-volt" : "text-volt/80")} />
                      <span className="text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={cn(
                    "mt-8 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-base font-bold transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    t.featured
                      ? "bg-volt text-[#08080a]"
                      : "border border-white/15 bg-white/5 text-foreground hover:bg-white/10"
                  )}
                >
                  {t.cta}
                </a>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
