import { useState } from "react"
import { motion } from "motion/react"
import { Check } from "lucide-react"
import { PLANS } from "@/data"
import { Reveal } from "@/components/Reveal"
import { PressButton } from "@/components/ui/PressButton"
import { cn } from "@/lib/utils"

export function Pricing() {
  const [yearly, setYearly] = useState(false)

  return (
    <section id="pricing" className="px-3 py-20 sm:px-5">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-brass-400">
              The Ledger
            </span>
            <h2 className="mt-3 font-display text-[clamp(2rem,5vw,3.2rem)] font-bold leading-tight tracking-tight text-parchment-50 emboss">
              Pick your bench
            </h2>

            {/* Skeuomorphic toggle switch — a real brass knob in a track */}
            <div className="mt-8 inline-flex items-center gap-4">
              <span
                className={cn(
                  "text-sm font-bold tracking-wide transition-colors",
                  !yearly ? "text-brass-300" : "text-parchment-300/60"
                )}
              >
                Monthly
              </span>
              <button
                role="switch"
                aria-checked={yearly}
                aria-label="Toggle yearly billing"
                onClick={() => setYearly((v) => !v)}
                className="switch-track relative h-9 w-[72px] cursor-pointer rounded-full p-1"
              >
                <motion.span
                  layout
                  transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 32,
                  }}
                  className={cn(
                    "brass-plate block h-7 w-7 rounded-full",
                    yearly ? "ml-auto" : ""
                  )}
                />
              </button>
              <span
                className={cn(
                  "text-sm font-bold tracking-wide transition-colors",
                  yearly ? "text-brass-300" : "text-parchment-300/60"
                )}
              >
                Yearly
                <span className="ml-1.5 rounded-full bg-wax-red/90 px-2 py-0.5 text-[10px] font-bold text-red-50">
                  -20%
                </span>
              </span>
            </div>
          </div>
        </Reveal>

        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => {
            const price = yearly ? p.yearly : p.monthly
            return (
              <Reveal key={p.name} delay={i * 0.08}>
                <div
                  className={cn(
                    "tex-grain relative flex h-full flex-col rounded-2xl p-7",
                    p.featured
                      ? "surface-leather stitched ring-2 ring-brass-500/60"
                      : "surface-parchment"
                  )}
                >
                  {p.featured && (
                    <div className="wax-seal absolute -right-3 -top-3 z-10 flex h-14 w-14 rotate-12 items-center justify-center rounded-full text-center text-[9px] font-bold uppercase leading-tight text-red-50">
                      Most
                      <br />
                      Loved
                    </div>
                  )}

                  <h3
                    className={cn(
                      "font-display text-2xl font-bold tracking-tight",
                      p.featured
                        ? "text-brass-300 emboss"
                        : "text-leather-800 engrave"
                    )}
                  >
                    {p.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-1.5 text-sm",
                      p.featured
                        ? "text-parchment-200/80"
                        : "text-leather-700/80"
                    )}
                  >
                    {p.blurb}
                  </p>

                  <div className="mt-6 flex items-end gap-1">
                    <span
                      className={cn(
                        "font-display text-5xl font-bold leading-none",
                        p.featured ? "text-parchment-50" : "text-leather-800"
                      )}
                    >
                      ${price}
                    </span>
                    <span
                      className={cn(
                        "mb-1 text-sm",
                        p.featured
                          ? "text-parchment-300/70"
                          : "text-leather-700/70"
                      )}
                    >
                      /mo
                    </span>
                  </div>
                  <p
                    className={cn(
                      "mt-1 text-xs uppercase tracking-wider",
                      p.featured
                        ? "text-parchment-300/60"
                        : "text-leather-600/70"
                    )}
                  >
                    {p.contacts}
                    {yearly && price > 0 ? " · billed yearly" : ""}
                  </p>

                  <ul className="mt-6 flex flex-1 flex-col gap-3">
                    {p.features.map((feat) => (
                      <li
                        key={feat}
                        className={cn(
                          "flex items-start gap-2.5 text-[14.5px]",
                          p.featured
                            ? "text-parchment-200/90"
                            : "text-leather-700"
                        )}
                      >
                        <span
                          className={cn(
                            "rivet mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                          )}
                        >
                          <Check
                            className="h-3 w-3 text-leather-900"
                            strokeWidth={3.5}
                          />
                        </span>
                        {feat}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7">
                    <PressButton
                      asChildHref="#cta"
                      variant={p.featured ? "brass" : "leather"}
                      className="w-full"
                    >
                      {price === 0 ? "Start free" : `Choose ${p.name}`}
                    </PressButton>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
