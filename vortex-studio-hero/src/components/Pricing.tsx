import { Check } from "lucide-react"
import { PRICING } from "@/data"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

export function Pricing() {
  return (
    <section id="pricing" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-14 max-w-2xl">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold">Engagements</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-silver-bright sm:text-5xl">
              Pick your depth.
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-4 text-fog">Flat monthly retainers. Pause or stop anytime. Projects start at $5,000 / month.</p>
          </Reveal>
        </div>

        <div className="perspective-stage grid gap-5 lg:grid-cols-3">
          {PRICING.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}>
              <article
                className={cn(
                  "preserve-3d relative flex h-full flex-col rounded-2xl p-7 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5",
                  p.featured
                    ? "shadow-gold border border-gold/40 bg-gradient-to-b from-navy-600 to-navy-700"
                    : "surface-extruded"
                )}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-gradient-to-b from-gold to-gold-deep px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#1a1300] shadow-gold">
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-2xl text-silver-bright">{p.name}</h3>
                <p className="mt-2 text-sm text-fog">{p.blurb}</p>
                <div className="mt-5 flex items-end gap-1">
                  <span className={cn("font-display text-4xl font-bold", p.featured ? "text-gold-leaf" : "text-silver-bright")}>
                    {p.price}
                  </span>
                  {p.cadence && <span className="mb-1 text-sm text-fog">{p.cadence}</span>}
                </div>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-fog">
                      <Check className={cn("mt-0.5 size-4 shrink-0", p.featured ? "text-gold" : "text-steel")} />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={cn(
                    "mt-7 inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 cursor-pointer",
                    p.featured
                      ? "shadow-gold bg-gradient-to-b from-gold to-gold-deep text-[#1a1300]"
                      : "border border-silver/20 bg-navy/40 text-silver-bright hover:border-gold/40"
                  )}
                >
                  {p.price === "Let's talk" ? "Book a call" : "Start a chat"}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
