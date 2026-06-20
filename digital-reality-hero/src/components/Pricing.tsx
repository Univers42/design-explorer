import { useState } from "react"
import { Check } from "lucide-react"
import { PRICING } from "@/data"
import { cn } from "@/lib/utils"

export function Pricing() {
  const [annual, setAnnual] = useState(false)

  return (
    <section id="pricing" className="px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="soft-chip inline-flex px-4 py-2 text-sm font-semibold text-ink-soft">
            Pricing
          </span>
          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Soft on you, too.
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Start free. Grow into deeper worlds whenever you're ready.
          </p>

          {/* soft pressable toggle */}
          <div className="mt-7 inline-flex items-center gap-3">
            <span className={cn("text-sm font-semibold", !annual ? "text-ink" : "text-ink-muted")}>
              Monthly
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={annual}
              aria-label="Toggle annual pricing"
              onClick={() => setAnnual((v) => !v)}
              className="soft-sunken relative h-9 w-16 rounded-full p-1"
            >
              <span
                className={cn(
                  "block size-7 rounded-full transition-transform duration-300",
                  annual ? "translate-x-7" : "translate-x-0"
                )}
                style={{
                  background: "linear-gradient(145deg,#5b7cfa,#3f5fe0)",
                  boxShadow: "3px 3px 7px rgba(63,95,224,0.4), inset 0 1px 0 rgba(255,255,255,0.5)",
                }}
              />
            </button>
            <span className={cn("text-sm font-semibold", annual ? "text-ink" : "text-ink-muted")}>
              Annual
              <span className="ml-1.5 rounded-full px-2 py-0.5 text-[11px] font-bold text-white" style={{ background: "#34c79a" }}>
                -20%
              </span>
            </span>
          </div>
        </div>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {PRICING.map((p) => {
            const monthly = Number(p.price)
            const shown = annual && monthly > 0 ? Math.round(monthly * 0.8) : monthly
            return (
              <div
                key={p.name}
                className={cn(
                  "relative flex flex-col p-8 transition-transform duration-300 hover:-translate-y-1",
                  p.featured ? "soft-raised-lg lg:-mt-4 lg:mb-4" : "soft-raised"
                )}
                style={{ borderRadius: "1.75rem" }}
              >
                {p.featured && (
                  <span
                    className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-xs font-bold text-white"
                    style={{
                      background: "linear-gradient(110deg,#5b7cfa,#9b7cff)",
                      boxShadow: "4px 4px 10px rgba(91,124,250,0.4)",
                    }}
                  >
                    Most loved
                  </span>
                )}
                <h3 className="font-display text-xl font-extrabold text-ink">{p.name}</h3>
                <p className="mt-1.5 text-sm text-ink-soft">{p.blurb}</p>
                <div className="mt-6 flex items-end gap-1">
                  <span className="font-display text-5xl font-black text-ink">
                    ${shown}
                  </span>
                  <span className="mb-1.5 text-sm text-ink-muted">
                    {monthly === 0 ? p.cadence : annual ? "/mo, billed yearly" : p.cadence}
                  </span>
                </div>
                <ul className="mt-7 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-ink-soft">
                      <span
                        className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-white"
                        style={{ background: "#34c79a", boxShadow: "2px 2px 5px rgba(52,199,154,0.4)" }}
                      >
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={cn(
                    "btn-soft mt-8 w-full px-6 py-3.5 text-base",
                    p.featured ? "btn-primary" : "btn-ghost"
                  )}
                >
                  {p.cta}
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
