import { ArrowUpRight, ArrowDownRight, Download, ChevronRight } from "lucide-react"
import { VideoBg } from "./VideoBg"
import { CountUp } from "./CountUp"
import { Sparkline } from "./Sparkline"
import { kpis, statusMeta, ticker } from "@/data"
import { cn } from "@/lib/utils"

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pb-10">
      {/* video background (Beyond Earth) */}
      <div className="absolute inset-0 -z-10 rounded-b-[28px] overflow-hidden">
        <VideoBg src="/hero.mp4" overlay={0.62} />
      </div>

      <div className="mx-auto max-w-[1280px] px-4 pt-28 sm:pt-32 lg:pt-36">
        {/* breadcrumb / report meta */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] font-500 uppercase tracking-wider text-white/55">
          <span>Orbis.Nft</span>
          <ChevronRight className="h-3 w-3" />
          <span className="text-white/80">Executive Summary</span>
          <span className="ml-2 rounded border border-white/15 px-1.5 py-0.5 text-white/60">
            Report · {new Date().toISOString().slice(0, 10)}
          </span>
        </div>

        {/* headline */}
        <div className="mt-5 max-w-3xl">
          <h1 className="font-display text-[40px] font-700 leading-[1.02] tracking-tight text-white sm:text-[56px] lg:text-[68px]">
            Beyond Earth,
            <br />
            <span className="bg-gradient-to-r from-white via-white to-brand-soft bg-clip-text text-transparent">
              measured to the decimal.
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/75 sm:text-base">
            The Orbis NFT collection, on one board-ready screen. Floor, volume,
            holders and mint health — high-level KPIs with live trends and
            traffic-light status. No noise. Just the numbers that decide.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#mint"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-700 text-white shadow-[0_10px_28px_rgba(30,79,255,0.5)] transition-all hover:bg-brand-ink"
            >
              Connect &amp; Mint
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#collections"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-700 text-white backdrop-blur-md transition-all hover:bg-white/10"
            >
              <Download className="h-4 w-4" />
              View full report
            </a>
          </div>
        </div>

        {/* KPI ROW — the executive showpiece */}
        <div id="overview" className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((k, i) => {
            const s = statusMeta[k.status]
            const up = k.deltaPct >= 0
            return (
              <div
                key={k.label}
                className="kpi-card status-rail shadow-kpi hover:shadow-kpi-hover"
                style={{ borderLeftColor: s.color, animationDelay: `${i * 80}ms` }}
              >
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-600 uppercase tracking-wide text-muted">
                      {k.label}
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-700"
                      style={{ background: s.soft, color: s.color }}
                    >
                      <span
                        className={cn("status-dot", k.status === "red" && "status-dot--pulse")}
                        style={{ background: s.dot, color: s.dot }}
                      />
                      {s.label}
                    </span>
                  </div>

                  <div className="mt-3 flex items-end gap-2">
                    <span className="tnum font-display text-[34px] font-700 leading-none text-ink lg:text-[40px]">
                      <CountUp
                        to={k.value}
                        decimals={k.decimals}
                        prefix={k.prefix}
                        suffix={k.suffix}
                      />
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[12px] font-700 tnum",
                        up ? "text-status-green" : "text-status-red"
                      )}
                      style={{ background: up ? "var(--color-status-green-soft)" : "var(--color-status-red-soft)" }}
                    >
                      {up ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
                      {up ? "+" : ""}
                      {k.deltaPct.toFixed(1)}%
                    </span>
                    <Sparkline
                      data={k.spark}
                      color={s.color}
                      width={108}
                      height={32}
                    />
                  </div>

                  <p className="mt-3 border-t border-line pt-2.5 text-[11.5px] leading-snug text-muted">
                    {k.note}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* live ticker strip */}
      <div className="mt-10 border-y border-white/10 bg-[#0b1220]/80 py-2.5 backdrop-blur-md">
        <div className="relative flex overflow-hidden">
          <div className="orb-marquee flex shrink-0 items-center gap-8 pr-8 font-mono text-[12px] font-600 tracking-wide text-white/70">
            {[...ticker, ...ticker].map((t, i) => (
              <span key={i} className="flex items-center gap-8">
                <span className={cn(t.includes("▲") && "text-status-green", t.includes("▼") && "text-status-red")}>
                  {t}
                </span>
                <span className="text-white/15">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
