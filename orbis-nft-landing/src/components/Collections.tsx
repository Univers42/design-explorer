import { Star, ArrowUpRight } from "lucide-react"
import { Reveal } from "./Reveal"
import { Sparkline } from "./Sparkline"
import { tiers, statusMeta } from "@/data"
import { cn } from "@/lib/utils"

export function Collections() {
  return (
    <section id="collections" className="mx-auto max-w-[1280px] px-4 py-20 lg:py-24">
      <Reveal>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] font-600 uppercase tracking-[0.2em] text-brand">
              Collection breakdown
            </span>
            <h2 className="mt-2 font-display text-[30px] font-700 tracking-tight text-ink sm:text-[38px]">
              Tier performance
            </h2>
            <p className="mt-2 max-w-md text-[15px] text-ink-2">
              Each rarity band tracked as its own KPI panel — floor, listings and
              owner concentration with a 7-day trend.
            </p>
          </div>
          <div className="rounded-xl border border-line bg-surface px-4 py-2.5 shadow-kpi">
            <span className="font-mono text-[12px] text-muted">3 tiers · </span>
            <span className="font-mono text-[12px] font-700 text-ink">10,000 supply</span>
          </div>
        </div>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {tiers.map((t, i) => {
          const s = statusMeta[t.status]
          return (
            <Reveal key={t.name} delay={i * 0.08}>
              <article
                className={cn(
                  "group relative flex h-full flex-col overflow-hidden rounded-[16px] border bg-surface p-6 transition-all duration-200",
                  t.featured
                    ? "border-brand/40 shadow-kpi-hover ring-1 ring-brand/15"
                    : "border-line shadow-kpi hover:-translate-y-1 hover:shadow-kpi-hover"
                )}
              >
                {t.featured && (
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-brand px-2.5 py-1 text-[10.5px] font-700 uppercase tracking-wide text-white">
                    <Star className="h-3 w-3" /> Top mover
                  </span>
                )}

                <div className="flex items-center gap-2">
                  <span
                    className="rounded-md px-2 py-0.5 text-[11px] font-700 uppercase tracking-wide"
                    style={{ background: s.soft, color: s.color }}
                  >
                    {t.tag}
                  </span>
                  <span className="font-mono text-[11px] text-muted">{t.rarity}</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-700 text-ink">{t.name}</h3>
                <p className="mt-1 font-mono text-[12px] text-muted">{t.supply}</p>

                <div className="mt-5 flex items-end justify-between">
                  <div>
                    <div className="text-[11px] font-600 uppercase tracking-wide text-muted">Floor</div>
                    <div className="tnum font-display text-[28px] font-700 leading-none text-ink">{t.price}</div>
                  </div>
                  <Sparkline data={t.spark} color={s.color} width={110} height={36} />
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-line pt-4">
                  {t.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="tnum text-sm font-700 text-ink">{m.value}</div>
                      <div className="text-[10.5px] leading-tight text-muted">{m.label}</div>
                    </div>
                  ))}
                </div>

                <a
                  href="#mint"
                  className={cn(
                    "mt-6 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-700 transition-all",
                    t.featured
                      ? "bg-brand text-white shadow-[0_8px_20px_rgba(30,79,255,0.4)] hover:bg-brand-ink"
                      : "border border-line bg-surface-2 text-ink hover:border-brand/40 hover:text-brand-ink"
                  )}
                >
                  Mint {t.name}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
