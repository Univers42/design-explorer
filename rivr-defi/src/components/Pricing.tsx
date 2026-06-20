import { motion } from "motion/react"
import { Check, ArrowUpRight } from "lucide-react"
import { TIERS } from "@/data"
import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const

export function Pricing() {
  const go = () => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="mx-auto w-full max-w-[1536px] px-3 py-10 md:px-5 md:py-20">
      <div className="mb-10 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-neon-cyan neon-text">
          // ACCESS.TIERS
        </p>
        <h2 className="mt-3 font-display text-3xl font-extrabold uppercase text-ink md:text-5xl">
          Governance & Access
        </h2>
        <p className="mx-auto mt-4 max-w-lg font-mono text-sm text-ink-dim">
          No lockups, no hidden fees. Stake to participate in governance and
          unlock deeper protocol rails.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {TIERS.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, delay: i * 0.1, ease }}
            className={cn(
              "relative flex flex-col border bg-panel/40 p-7 chamfer",
              t.featured
                ? "border-neon-cyan/70 bg-panel/70 shadow-[0_0_40px_rgba(0,240,255,0.18)]"
                : "border-border-neon"
            )}
          >
            {t.featured && (
              <span className="absolute -top-px right-6 bg-neon-cyan px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-void chamfer-sm">
                Recommended
              </span>
            )}
            <p className="font-display text-sm font-bold uppercase tracking-[0.25em] text-neon-cyan">
              {t.name}
            </p>
            <div className="mt-5 flex items-end gap-2">
              <span className="font-display text-4xl font-extrabold text-ink md:text-5xl">
                {t.price}
              </span>
              <span className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-dim">
                {t.cadence}
              </span>
            </div>
            <p className="mt-3 font-mono text-xs text-ink-dim">{t.desc}</p>

            <ul className="mt-6 space-y-3">
              {t.perks.map((p) => (
                <li key={p} className="flex items-start gap-3 font-mono text-xs text-ink">
                  <Check
                    className={cn(
                      "mt-0.5 size-4 shrink-0",
                      t.featured ? "text-neon-lime" : "text-neon-cyan"
                    )}
                  />
                  {p}
                </li>
              ))}
            </ul>

            <button
              onClick={go}
              className={cn(
                "group mt-7 inline-flex cursor-pointer items-center justify-center gap-2 px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] transition-all chamfer-sm",
                t.featured
                  ? "bg-neon-cyan text-void hover:shadow-[0_0_28px_rgba(0,240,255,0.65)]"
                  : "border border-border-neon bg-void/40 text-ink hover:border-neon-magenta hover:text-neon-magenta"
              )}
            >
              {t.cta}
              <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
