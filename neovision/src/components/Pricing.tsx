import { useState } from "react"
import { Check } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { SectionHeader } from "@/components/SectionHeader"
import { PRICING } from "@/data"
import { cn } from "@/lib/utils"

export function Pricing() {
  const [annual, setAnnual] = useState(true)

  return (
    <section id="pricing" className="relative mx-auto max-w-7xl px-5 py-24 md:px-12 md:py-32">
      <SectionHeader
        eyebrow="Pricing"
        title={
          <>
            Start free. <span className="text-gradient">Scale to planet.</span>
          </>
        }
        body="Transparent plans for makers, teams, and enterprises. No hidden render fees."
      />

      <FadeUp className="mt-8 flex items-center justify-center gap-3">
        <span className={cn("text-sm", !annual ? "text-foreground" : "text-muted-foreground")}>
          Monthly
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={annual}
          aria-label="Toggle annual billing"
          onClick={() => setAnnual((v) => !v)}
          className={cn(
            "relative h-7 w-12 cursor-pointer rounded-full border border-white/10 transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
            annual ? "bg-primary" : "bg-secondary"
          )}
        >
          <span
            className={cn(
              "absolute top-1/2 size-5 -translate-y-1/2 rounded-full bg-white transition-all",
              annual ? "left-6" : "left-1"
            )}
          />
        </button>
        <span className={cn("text-sm", annual ? "text-foreground" : "text-muted-foreground")}>
          Annual <span className="text-gold">−20%</span>
        </span>
      </FadeUp>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {PRICING.map((p, i) => {
          const showPrice =
            annual && p.price.startsWith("$") && p.price !== "$0"
              ? `$${Math.round(parseInt(p.price.slice(1), 10) * 0.8)}`
              : p.price
          return (
            <FadeUp
              key={p.name}
              delay={i * 0.08}
              className={cn(
                "relative flex flex-col rounded-3xl border p-7 transition-all duration-300",
                p.featured
                  ? "border-gold/40 bg-card ring-glow lg:-translate-y-3"
                  : "border-white/10 bg-card/40 hover:border-white/20"
              )}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-gold to-gold-2 px-3 py-1 text-xs font-semibold text-[#0f172a]">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-lg font-medium text-foreground">{p.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
              <div className="mt-5 flex items-end gap-1">
                <span className="font-display text-4xl font-light text-foreground">{showPrice}</span>
                <span className="mb-1 text-sm text-muted-foreground">{p.period}</span>
              </div>
              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-gold" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={cn(
                  "mt-7 inline-flex cursor-pointer items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                  p.featured
                    ? "bg-primary text-primary-foreground hover:bg-gold-2"
                    : "border border-input text-foreground hover:bg-white/5"
                )}
              >
                {p.cta}
              </a>
            </FadeUp>
          )
        })}
      </div>
    </section>
  )
}
