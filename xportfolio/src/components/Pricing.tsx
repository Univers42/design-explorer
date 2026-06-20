import { Check } from "lucide-react"
import { PRICING } from "@/data"
import { Reveal } from "@/components/Reveal"
import { cn } from "@/lib/utils"

export function Pricing() {
  return (
    <section id="pricing" className="border-b border-line bg-paper-2">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 border-b border-line py-10 lg:grid-cols-12 lg:items-end">
          <div className="flex items-center gap-3 lg:col-span-3">
            <span className="swiss-index text-sm text-accent">[06]</span>
            <span className="swiss-label text-ink-mute">Engagements</span>
          </div>
          <h2 className="swiss-display text-[clamp(2.25rem,6vw,4.5rem)] text-ink lg:col-span-6">
            Pick a scope
          </h2>
          <p className="text-sm text-ink-mute lg:col-span-3 lg:text-right">
            Fixed pricing. No retroactive surprises — ever.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px border-x border-line bg-line md:grid-cols-3">
          {PRICING.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06}>
              <div
                className={cn(
                  "flex h-full flex-col p-8",
                  p.featured ? "bg-ink text-paper" : "bg-paper text-ink"
                )}
              >
                <div className="flex items-center justify-between">
                  <h3 className="swiss-display text-3xl">{p.name}</h3>
                  <span
                    className={cn(
                      "swiss-label",
                      p.featured ? "text-accent" : "text-ink-mute"
                    )}
                  >
                    {p.cadence}
                  </span>
                </div>

                <div className="mt-7 flex items-baseline gap-2">
                  {p.price !== "Retainer" && (
                    <span
                      className={cn(
                        "swiss-display text-2xl",
                        p.featured ? "text-paper/70" : "text-ink-mute"
                      )}
                    >
                      $
                    </span>
                  )}
                  <span className="swiss-display text-6xl">{p.price}</span>
                </div>

                <p
                  className={cn(
                    "mt-4 text-sm leading-relaxed",
                    p.featured ? "text-paper/80" : "text-ink-soft"
                  )}
                >
                  {p.blurb}
                </p>

                <ul className="mt-8 flex flex-1 flex-col gap-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <Check
                        className={cn(
                          "mt-0.5 size-4 shrink-0",
                          p.featured ? "text-accent" : "text-accent"
                        )}
                      />
                      <span
                        className={p.featured ? "text-paper/90" : "text-ink-soft"}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={cn(
                    "mt-8 flex h-12 items-center justify-center border font-mono text-[0.72rem] font-semibold uppercase tracking-[0.18em] transition-colors",
                    p.featured
                      ? "border-accent bg-accent text-accent-ink hover:bg-paper hover:border-paper hover:text-ink"
                      : "border-ink bg-transparent text-ink hover:bg-ink hover:text-paper"
                  )}
                >
                  {p.price === "Retainer" ? "Enquire" : "Start this"}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
