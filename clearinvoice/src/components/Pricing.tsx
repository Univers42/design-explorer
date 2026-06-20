import { Check } from "lucide-react"
import { PRICING } from "@/data"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

export function Pricing() {
  return (
    <section
      id="pricing"
      className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-36"
    >
      <Reveal>
        <div className="flex items-center gap-3 text-ink/60">
          <span className="h-px w-10 bg-ink/30" />
          <span className="overline">One price. No surprises.</span>
        </div>
        <h2 className="type-giant type-section mt-6 max-w-[12ch] text-ink">
          Pick a plan. <span className="text-vermillion">Done.</span>
        </h2>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-px border-[1.5px] border-ink bg-ink lg:grid-cols-3">
        {PRICING.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <div
              className={cn(
                "flex h-full flex-col p-8 sm:p-10",
                p.featured ? "bg-ink text-paper" : "bg-paper text-ink"
              )}
            >
              <div className="flex items-center justify-between">
                <h3
                  className="text-xl font-extrabold tracking-mega"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {p.name}
                </h3>
                {p.featured && (
                  <span className="overline bg-vermillion px-3 py-1 text-white">
                    Most picked
                  </span>
                )}
              </div>

              <div className="mt-8 flex items-end gap-1">
                <span className="type-giant text-[clamp(3rem,7vw,5rem)]">
                  {p.price}
                </span>
                <span
                  className={cn(
                    "mb-3 text-sm",
                    p.featured ? "text-paper/60" : "text-muted-foreground"
                  )}
                >
                  {p.cadence}
                </span>
              </div>

              <p
                className={cn(
                  "mt-2 text-sm leading-relaxed",
                  p.featured ? "text-paper/70" : "text-muted-foreground"
                )}
              >
                {p.tagline}
              </p>

              <ul className="mt-8 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check
                      className={cn(
                        "mt-0.5 size-4 shrink-0",
                        p.featured ? "text-vermillion" : "text-vermillion"
                      )}
                    />
                    <span className={p.featured ? "text-paper" : "text-ink"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={cn(
                  "mt-10 inline-flex cursor-pointer items-center justify-center py-4 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5",
                  p.featured
                    ? "bg-vermillion text-white hover:bg-white hover:text-ink"
                    : "border-[1.5px] border-ink bg-paper text-ink hover:bg-ink hover:text-paper"
                )}
              >
                {p.cta}
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
