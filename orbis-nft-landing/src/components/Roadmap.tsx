import { CheckCircle2, Loader2, CircleDashed } from "lucide-react"
import { Reveal } from "./Reveal"
import { milestones, statusMeta } from "@/data"

const iconFor = {
  green: CheckCircle2,
  yellow: Loader2,
  red: CircleDashed,
} as const

export function Roadmap() {
  return (
    <section id="roadmap" className="border-y border-line bg-surface-2/60">
      <div className="mx-auto max-w-[1280px] px-4 py-20 lg:py-24">
        <Reveal>
          <span className="font-mono text-[11px] font-600 uppercase tracking-[0.2em] text-brand">
            Delivery tracker
          </span>
          <h2 className="mt-2 font-display text-[30px] font-700 tracking-tight text-ink sm:text-[38px]">
            Roadmap status
          </h2>
          <p className="mt-2 max-w-md text-[15px] text-ink-2">
            Quarterly milestones with traffic-light delivery status — shipped,
            in progress, or queued.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {milestones.map((m, i) => {
            const s = statusMeta[m.status]
            const Icon = iconFor[m.status]
            return (
              <Reveal key={m.q} delay={i * 0.08}>
                <div
                  className="kpi-card status-rail h-full p-5 shadow-kpi"
                  style={{ borderLeftColor: s.color }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-700 text-ink">{m.q}</span>
                    <Icon className="h-5 w-5" style={{ color: s.color }} />
                  </div>
                  <span
                    className="mt-3 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-700"
                    style={{ background: s.soft, color: s.color }}
                  >
                    {m.label}
                  </span>
                  <p className="mt-3 text-[13px] leading-snug text-ink-2">{m.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
