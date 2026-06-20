import { useState } from "react"
import { motion } from "motion/react"
import { Check, Sparkles } from "lucide-react"
import { PLANS } from "@/data"
import { cn } from "@/lib/utils"

export default function Plans() {
  const [annual, setAnnual] = useState(false)

  return (
    <section id="plans" className="relative px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="clay-soft inline-flex px-4 py-2 text-sm font-bold text-clay-pink">
            Plans
          </span>
          <h2 className="mt-5 text-4xl text-clay-ink sm:text-5xl">
            Pick how much you want revealed.
          </h2>

          {/* Billing toggle */}
          <div className="mt-8 inline-flex">
            <div className="clay-inset flex items-center gap-1 rounded-full p-1.5">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={cn(
                  "cursor-pointer rounded-full px-5 py-2 text-sm font-bold transition-all",
                  !annual ? "clay-btn text-white" : "text-clay-muted"
                )}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={cn(
                  "cursor-pointer rounded-full px-5 py-2 text-sm font-bold transition-all",
                  annual ? "clay-btn text-white" : "text-clay-muted"
                )}
              >
                Yearly
                <span className="ml-1.5 text-xs opacity-80">−20%</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => {
            const monthly = Number(p.price.replace("$", ""))
            const shown =
              monthly === 0
                ? "$0"
                : annual
                  ? `$${Math.round(monthly * 12 * 0.8)}`
                  : p.price
            const cadence = monthly === 0 ? p.cadence : annual ? "per year" : "per month"

            return (
              <motion.article
                key={p.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.34, 1.56, 0.64, 1] }}
                className={cn(
                  "clay relative flex flex-col p-8",
                  p.featured && "lg:-mt-4 lg:mb-4 ring-4 ring-clay-violet/30"
                )}
              >
                {p.featured && (
                  <span className="clay-btn absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 text-xs font-extrabold">
                    <Sparkles className="mr-1 inline size-3.5" />
                    Most revealed
                  </span>
                )}
                <h3 className="font-display text-2xl font-black" style={{ color: p.accent }}>
                  {p.name}
                </h3>
                <p className="mt-2 text-sm font-medium text-clay-muted">{p.blurb}</p>
                <div className="mt-5 flex items-end gap-1.5">
                  <span className="font-display text-5xl font-black text-clay-ink">
                    {shown}
                  </span>
                  <span className="mb-1.5 text-sm font-semibold text-clay-muted">
                    {cadence}
                  </span>
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {p.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-3 text-[15px] font-semibold text-clay-ink">
                      <span
                        className="clay-blob mt-0.5 flex size-6 shrink-0 items-center justify-center text-white"
                        style={{ background: p.accent }}
                      >
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      {perk}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={cn(
                    "mt-8 inline-flex cursor-pointer items-center justify-center rounded-2xl px-6 py-3.5 text-sm font-extrabold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-clay-violet/40",
                    p.featured ? "clay-btn" : "clay-soft text-clay-ink"
                  )}
                >
                  {monthly === 0 ? "Start free" : `Choose ${p.name}`}
                </a>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
