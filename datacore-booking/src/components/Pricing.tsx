import { useRef, useState } from "react"
import { motion, useInView } from "motion/react"
import { Check } from "lucide-react"
import { pricing } from "@/data"
import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const

export function Pricing() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })
  const [annual, setAnnual] = useState(false)

  return (
    <section id="pricing" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mono-label text-xs text-gold">// pricing</span>
          <h2 className="mt-3 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
            Pick a box. Scale any time.
          </h2>
          <p className="mt-4 font-body text-lg text-muted-foreground">
            Flat, honest pricing. No per-booking fees, no surprises.
          </p>

          {/* billing toggle */}
          <div className="mt-7 inline-flex items-center gap-3 rounded-2xl border border-border bg-card p-1.5">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={cn(
                "rounded-xl px-4 py-2 font-cabin text-sm font-semibold transition-colors cursor-pointer",
                !annual ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground"
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={cn(
                "rounded-xl px-4 py-2 font-cabin text-sm font-semibold transition-colors cursor-pointer",
                annual ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground"
              )}
            >
              Annual <span className="text-mint">-20%</span>
            </button>
          </div>
        </div>

        <div
          ref={ref}
          className="mt-12 grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-3"
        >
          {pricing.map((p, i) => {
            const base = parseInt(p.price.replace("$", ""), 10)
            const shown = annual ? Math.round(base * 0.8) : base
            return (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.1, ease }}
                className={cn(
                  "bento bento-hover flex flex-col p-6 sm:p-7",
                  p.featured && "bento-accent lg:-translate-y-3 lg:scale-[1.03]"
                )}
              >
                <div className="flex items-center justify-between">
                  <h3
                    className={cn(
                      "font-sans text-lg font-extrabold tracking-tight",
                      p.featured ? "text-white" : "text-foreground"
                    )}
                  >
                    {p.name}
                  </h3>
                  {p.featured && (
                    <span className="rounded-full bg-white/20 px-2.5 py-1 font-cabin text-[11px] font-bold uppercase tracking-wide text-white">
                      Popular
                    </span>
                  )}
                </div>
                <p
                  className={cn(
                    "mt-1 font-body text-sm",
                    p.featured ? "text-white/85" : "text-muted-foreground"
                  )}
                >
                  {p.tagline}
                </p>

                <div className="mt-5 flex items-baseline gap-1">
                  <span
                    className={cn(
                      "font-serif text-5xl leading-none",
                      p.featured ? "text-white" : "text-foreground"
                    )}
                  >
                    ${shown}
                  </span>
                  <span
                    className={cn(
                      "font-mono text-sm",
                      p.featured ? "text-white/70" : "text-muted-foreground"
                    )}
                  >
                    {p.period}
                  </span>
                </div>

                <ul className="mt-6 flex flex-1 flex-col gap-3">
                  {p.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span
                        className={cn(
                          "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md",
                          p.featured ? "bg-white/20 text-white" : "bg-primary/15 text-primary-soft"
                        )}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                      <span
                        className={cn(
                          "font-body text-sm",
                          p.featured ? "text-white/90" : "text-foreground"
                        )}
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={cn(
                    "mt-7 inline-flex items-center justify-center rounded-[14px] px-5 py-3 font-cabin text-sm font-semibold transition-all hover:-translate-y-0.5 cursor-pointer",
                    p.featured
                      ? "bg-white text-secondary hover:bg-white/90"
                      : "bg-primary text-primary-foreground hover:bg-primary-soft"
                  )}
                >
                  {p.cta}
                </a>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
