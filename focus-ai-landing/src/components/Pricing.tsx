import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { Check } from "lucide-react"
import { Reveal } from "./Reveal"
import { PLANS } from "@/data"
import { cn } from "@/lib/utils"

export function Pricing() {
  const [annual, setAnnual] = useState(false)
  const reduce = useReducedMotion()

  const priceFor = (raw: string) => {
    const n = Number(raw.replace(/[^0-9.]/g, ""))
    if (!n) return raw
    return annual ? `$${Math.round(n * 10)}` : raw
  }
  const cadenceFor = (c: string, raw: string) => {
    const n = Number(raw.replace(/[^0-9.]/g, ""))
    if (!n) return c
    return annual ? "per year" : c
  }

  return (
    <section id="pricing" className="relative py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-volt">Pricing</span>
          <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">
            Pick your <span className="text-kinetic">momentum</span>.
          </h2>
          <p className="mt-4 text-muted">Start free. Upgrade when flow becomes a habit.</p>

          {/* animated billing toggle */}
          <div className="mt-7 inline-flex items-center gap-3 rounded-full glass p-1.5">
            <button
              onClick={() => setAnnual(false)}
              className={cn(
                "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                !annual ? "text-white" : "text-muted"
              )}
            >
              {!annual && (
                <motion.span
                  layoutId="bill"
                  className="absolute inset-0 rounded-full bg-volt"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">Monthly</span>
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={cn(
                "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                annual ? "text-white" : "text-muted"
              )}
            >
              {annual && (
                <motion.span
                  layoutId="bill"
                  className="absolute inset-0 rounded-full bg-volt"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">Annual · 2 months free</span>
            </button>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} dir="up">
              <motion.div
                whileHover={reduce ? undefined : { y: -8 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "relative flex h-full flex-col overflow-hidden rounded-3xl p-7",
                  p.featured
                    ? "border border-volt/40 bg-surface-2"
                    : "glass"
                )}
              >
                {p.featured && (
                  <>
                    <span className="pointer-events-none absolute -inset-px rounded-3xl fx-sheen opacity-25 blur-[1px]" />
                    <span className="relative -mt-1 mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-volt px-3 py-1 text-xs font-semibold text-white">
                      Most chosen
                    </span>
                  </>
                )}
                <div className="relative">
                  <h3 className="text-lg font-bold">{p.name}</h3>
                  <p className="mt-1 text-sm text-muted">{p.tagline}</p>
                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="font-display text-4xl font-extrabold">{priceFor(p.price)}</span>
                    <span className="text-sm text-muted">{cadenceFor(p.cadence, p.price)}</span>
                  </div>
                  <ul className="mt-6 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <Check className="mt-0.5 size-4 shrink-0 text-cyan" />
                        <span className="text-muted">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
                  }}
                  className={cn(
                    "relative mt-7 inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition-transform duration-300 hover:scale-[1.03] active:scale-95",
                    p.featured
                      ? "bg-volt text-white"
                      : "border border-white/15 text-foreground hover:border-white/30"
                  )}
                >
                  {p.cta}
                </a>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
