import { useState } from "react"
import { Check } from "lucide-react"
import { plans } from "@/data"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

export function Pricing() {
  const [annual, setAnnual] = useState(false)

  return (
    <section id="pricing" className="px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="nm-inset-sm inline-block rounded-full px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.15em] text-amber">
            Pricing
          </span>
          <h2 className="mt-5 text-[clamp(2rem,4.5vw,3rem)] font-extrabold text-ink">
            Simple pricing that scales with you
          </h2>

          {/* billing toggle */}
          <div className="nm-inset mx-auto mt-7 inline-flex items-center gap-1 rounded-full p-1.5">
            <button
              onClick={() => setAnnual(false)}
              className={cn(
                "cursor-pointer rounded-full px-5 py-2 text-[13px] font-bold transition-all",
                !annual ? "nm-raised-sm text-ink" : "text-ink-faint"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={cn(
                "cursor-pointer rounded-full px-5 py-2 text-[13px] font-bold transition-all",
                annual ? "nm-raised-sm text-ink" : "text-ink-faint"
              )}
            >
              Annual
              <span className="ml-1.5 text-mint">-20%</span>
            </button>
          </div>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((p, i) => {
            const monthly = parseInt(p.price.replace("$", ""), 10)
            const shown =
              monthly === 0
                ? "$0"
                : annual
                ? `$${Math.round(monthly * 0.8)}`
                : `$${monthly}`
            return (
              <Reveal key={p.name} delay={i * 0.08}>
                <div
                  className={cn(
                    "relative flex h-full flex-col rounded-[30px] p-7 transition-transform duration-300",
                    p.featured ? "nm-raised-lg lg:-translate-y-3" : "nm-raised"
                  )}
                >
                  {p.featured && (
                    <span className="nm-accent absolute -top-3 right-7 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider">
                      Most popular
                    </span>
                  )}
                  <h3 className="text-[20px] font-extrabold text-ink">{p.name}</h3>
                  <p className="mt-1.5 min-h-[44px] text-[14px] font-medium text-ink-soft">
                    {p.blurb}
                  </p>
                  <div className="mt-5 flex items-end gap-1.5">
                    <span className="text-[44px] font-extrabold leading-none tracking-tight text-ink">
                      {shown}
                    </span>
                    <span className="mb-1.5 text-[13px] font-semibold text-ink-faint">
                      {monthly === 0 ? p.cadence : annual ? "per user / mo" : p.cadence}
                    </span>
                  </div>

                  <ul className="mt-6 flex flex-1 flex-col gap-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <span
                          className={cn(
                            "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                            p.featured ? "nm-disc" : "nm-inset-sm"
                          )}
                        >
                          <Check
                            className={cn("size-3", p.featured ? "text-accent" : "text-mint")}
                            strokeWidth={3.5}
                          />
                        </span>
                        <span className="text-[14px] font-medium text-ink-soft">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#signup"
                    className={cn(
                      "mt-7 cursor-pointer rounded-[16px] py-3.5 text-center text-[14px] font-bold",
                      p.featured ? "nm-accent" : "nm-press text-ink"
                    )}
                  >
                    {p.cta}
                  </a>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
