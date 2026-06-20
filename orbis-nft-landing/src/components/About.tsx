import { Gauge, ShieldCheck, Layers } from "lucide-react"
import { VideoBg } from "./VideoBg"
import { Reveal } from "./Reveal"
import { CountUp } from "./CountUp"
import { segments, statusMeta } from "@/data"

const highlights = [
  { icon: ShieldCheck, label: "On-chain provenance", value: "100% verified" },
  { icon: Layers, label: "Total supply", value: "10,000 pieces" },
  { icon: Gauge, label: "Composite health", value: "Strong" },
]

export function About() {
  return (
    <section id="holders" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <VideoBg src="/about.mp4" overlay={0.7} />
      </div>

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-4 py-20 lg:grid-cols-12 lg:py-28">
        {/* left — thesis */}
        <div className="lg:col-span-6">
          <Reveal>
            <span className="font-mono text-[11px] font-600 uppercase tracking-[0.2em] text-brand-soft">
              At-a-glance insights
            </span>
            <h2 className="mt-3 font-display text-[30px] font-700 leading-tight tracking-tight text-white sm:text-[40px]">
              One collection.
              <br />
              One executive view.
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-white/75">
              Orbis distils ten thousand on-chain stories into the handful of
              metrics a decision-maker actually acts on. Holder cohorts, liquidity
              and momentum are summarised — never dumped — so the signal stays
              loud and the detail stays one click away.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {highlights.map((h) => (
                <div
                  key={h.label}
                  className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-md"
                >
                  <h.icon className="h-5 w-5 text-brand-soft" />
                  <div className="mt-3 text-sm font-700 text-white">{h.value}</div>
                  <div className="mt-0.5 text-[11.5px] text-white/60">{h.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* right — holder segments summary card */}
        <div className="lg:col-span-6">
          <Reveal delay={0.1}>
            <div className="rounded-[18px] border border-line bg-surface p-6 shadow-float sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-display text-lg font-700 text-ink">
                    Holder Health
                  </h3>
                  <p className="text-[12px] text-muted">Cohort distribution · live</p>
                </div>
                <div className="rounded-xl bg-brand-soft px-3 py-2 text-right">
                  <div className="tnum font-display text-2xl font-700 leading-none text-brand-ink">
                    <CountUp to={86} suffix="" />
                  </div>
                  <div className="text-[10px] font-600 uppercase tracking-wide text-brand-ink/70">
                    Score / 100
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {segments.map((seg) => {
                  const s = statusMeta[seg.status]
                  return (
                    <div key={seg.label}>
                      <div className="flex items-center justify-between text-[13px]">
                        <span className="flex items-center gap-2 font-600 text-ink-2">
                          <span className="status-dot" style={{ background: s.dot }} />
                          {seg.label}
                        </span>
                        <span className="tnum font-700 text-ink">{seg.pct}%</span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-surface-2">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${seg.pct}%`, background: s.color }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 border-t border-line pt-5">
                {[
                  { k: "Avg hold", v: "71d" },
                  { k: "Whale conc.", v: "8.2%" },
                  { k: "Listed", v: "2.4%" },
                ].map((m) => (
                  <div key={m.k} className="rounded-xl bg-surface-2 p-3 text-center">
                    <div className="tnum font-display text-lg font-700 text-ink">{m.v}</div>
                    <div className="text-[10.5px] uppercase tracking-wide text-muted">{m.k}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
