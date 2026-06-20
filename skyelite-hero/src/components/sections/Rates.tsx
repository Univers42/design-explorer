import { motion } from "motion/react"
import { Check, Minus, Sparkles } from "lucide-react"
import { TIERS } from "@/data"
import { SectionHeading } from "@/components/SectionHeading"
import { cn } from "@/lib/utils"

const COMPARISON: { label: string; values: (boolean | string)[] }[] = [
  { label: "Flat all-in pricing", values: [true, true, true] },
  { label: "Guaranteed availability", values: ["8 hrs", "4 hrs", "2 hrs"] },
  { label: "Dedicated advisor", values: [false, true, "Named team"] },
  { label: "Complimentary catering", values: [false, true, true] },
  { label: "Ultra-long-range fleet", values: [false, false, true] },
  { label: "Per-leg discount", values: ["—", "Up to 18%", "Lowest rate"] },
]

function Cell({ v }: { v: boolean | string }) {
  if (v === true)
    return (
      <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-sky-soft text-sky">
        <Check className="h-3.5 w-3.5" />
      </span>
    )
  if (v === false)
    return (
      <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-slate-100 text-slate-300">
        <Minus className="h-3.5 w-3.5" />
      </span>
    )
  return <span className="text-sm font-medium text-ink">{v}</span>
}

export function Rates() {
  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="rates" className="relative bg-canvas py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <SectionHeading
          eyebrow="Transparent rates"
          title={
            <>
              Pick a tier. <span className="text-sky">Pay only for what you fly.</span>
            </>
          }
          subtitle="No six-figure deposits, no lock-ins. Upgrade, downgrade or pause any time."
        />

        <div id="benefits" className="mt-14 grid gap-6 lg:grid-cols-3">
          {TIERS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className={cn(
                "feature-card relative flex flex-col p-8",
                t.featured &&
                  "border-sky/40 shadow-[0_24px_60px_rgba(37,99,235,0.18)] lg:-mt-4 lg:mb-4"
              )}
            >
              {t.featured && (
                <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-ink px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-wide text-white">
                  <Sparkles className="h-3 w-3 text-gold" /> Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold text-ink">{t.name}</h3>
              <div className="mt-3 flex items-end gap-1">
                <span className="text-4xl font-bold tracking-tight text-ink">
                  {t.price}
                </span>
                <span className="mb-1 text-sm text-ink-muted">/ {t.cadence}</span>
              </div>
              <p className="mt-3 text-sm text-ink-soft">{t.blurb}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => scrollTo("#contact")}
                className={cn(
                  "mt-7 w-full rounded-full px-5 py-3 text-sm font-semibold transition-colors",
                  t.featured
                    ? "bg-ink text-white hover:bg-[#1a2229]"
                    : "border border-ink/15 bg-white text-ink hover:bg-surface-alt"
                )}
              >
                {t.cta}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Comparison table — Feature-Rich Showcase signature. */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mt-16 overflow-hidden rounded-3xl border border-hairline bg-white shadow-[0_12px_40px_rgba(16,24,40,0.06)]"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b border-hairline bg-surface-alt/60">
                  <th className="px-6 py-5 text-sm font-semibold text-ink">
                    Compare every tier
                  </th>
                  {TIERS.map((t) => (
                    <th
                      key={t.name}
                      className={cn(
                        "px-6 py-5 text-center text-sm font-semibold",
                        t.featured ? "text-sky" : "text-ink"
                      )}
                    >
                      {t.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row, ri) => (
                  <tr
                    key={row.label}
                    className={cn(
                      "border-b border-hairline last:border-0",
                      ri % 2 === 1 && "bg-canvas/60"
                    )}
                  >
                    <td className="px-6 py-4 text-sm font-medium text-ink">
                      {row.label}
                    </td>
                    {row.values.map((v, vi) => (
                      <td
                        key={vi}
                        className={cn(
                          "px-6 py-4 text-center",
                          TIERS[vi].featured && "bg-sky-soft/30"
                        )}
                      >
                        <Cell v={v} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
