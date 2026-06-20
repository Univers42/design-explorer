import { Reveal } from "@/components/Reveal"
import { Counter } from "@/components/Counter"

const STATS = [
  { to: 18.3, suffix: "K+", decimals: 1, label: "Active users" },
  { to: 4.2, suffix: "M", decimals: 1, label: "Tasks automated" },
  { to: 99.98, suffix: "%", decimals: 2, label: "Uptime" },
  { to: 12, suffix: "h", decimals: 0, label: "Saved per week" },
]

export function Stats() {
  return (
    <section className="px-6 py-16">
      <Reveal className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-4">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="press cursor-default bg-white px-6 py-8 text-center hover:bg-zinc-50"
          >
            <div className="text-4xl font-semibold tracking-tight md:text-5xl">
              <Counter to={s.to} suffix={s.suffix} decimals={s.decimals} />
            </div>
            <div className="font-mono-label mt-2 text-[11px] text-zinc-400">
              {s.label}
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
