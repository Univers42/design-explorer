import { Check } from "lucide-react"
import { PLANS } from "@/data"
import FadeUp from "./FadeUp"
import { cn } from "@/lib/utils"

export default function Pricing() {
  const go = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="relative bg-black py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <FadeUp>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-gold glow-gold">
            Pricing
          </p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.05] tracking-tight text-cinema sm:text-5xl">
            Pick a lane. Render in the dark.
          </h2>
        </FadeUp>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <FadeUp key={p.name} delay={i * 0.08}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-2xl border p-7 transition-colors",
                  p.featured
                    ? "border-gold/40 bg-surface-1 ring-glow-gold"
                    : "border-border bg-surface-1 hover:border-white/20"
                )}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-gold px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-black">
                    Most chosen
                  </span>
                )}
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.blurb}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span
                    className={cn(
                      "font-serif text-5xl",
                      p.featured ? "text-gold-grad glow-gold" : "text-cinema"
                    )}
                  >
                    {p.price}
                  </span>
                  <span className="text-sm text-muted-foreground">{p.cadence}</span>
                </div>

                <ul className="mt-7 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-gold" />
                      <span className="text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={go}
                  className={cn(
                    "mt-8 w-full cursor-pointer rounded-md px-5 py-3 text-sm font-semibold transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
                    p.featured
                      ? "bg-gold text-black focus-visible:ring-gold"
                      : "border border-border bg-surface-2 text-foreground hover:border-white/25 focus-visible:ring-white/40"
                  )}
                >
                  {p.cta}
                </button>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
