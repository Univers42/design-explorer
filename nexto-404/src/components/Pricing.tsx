import { Check } from "lucide-react"
import { Reveal } from "./Reveal"
import { Eyebrow } from "./Features"
import { plans } from "@/data"
import { cn } from "@/lib/utils"

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 px-5 py-20 sm:px-10">
      <div className="mx-auto max-w-[1100px]">
        <Reveal>
          <div className="mb-14 text-center">
            <Eyebrow>Pricing</Eyebrow>
            <h2 className="mt-4 text-[clamp(28px,4vw,42px)] font-medium tracking-[-1px] text-ink">
              Plans that scale with your traffic
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15px] text-ink-soft">
              Start free, upgrade when you're ready. No dead ends in the billing either.
            </p>
          </div>
        </Reveal>

        <div className="grid items-stretch gap-6 md:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div
                className={cn(
                  "flex h-full flex-col rounded-soft p-8",
                  p.featured ? "neu-inset" : "neu-raised"
                )}
              >
                {p.featured && (
                  <span className="neu-accent mb-4 inline-flex w-fit items-center rounded-pill px-3 py-1 text-[11px] font-semibold tracking-wide uppercase">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-semibold text-ink">{p.name}</h3>
                <div className="mt-3 flex items-end gap-1">
                  <span className="text-4xl font-bold tracking-tight text-ink">{p.price}</span>
                  <span className="mb-1 text-sm text-ink-mute">{p.cadence}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.blurb}</p>

                <ul className="mt-6 mb-8 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-ink-soft">
                      <span className="neu-raised-sm mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full">
                        <Check className="h-3 w-3 text-violet-deep" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={cn(
                    "mt-auto inline-flex cursor-pointer items-center justify-center rounded-pill px-6 py-3 text-sm font-semibold",
                    p.featured ? "neu-accent" : "neu-raised neu-press text-ink"
                  )}
                >
                  {p.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
