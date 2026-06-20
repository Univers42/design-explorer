import { STATS } from "@/data"

export default function Stats() {
  return (
    <section id="numbers" className="border-b border-ink bg-ink text-paper">
      <div className="swiss-container py-16 md:py-24">
        <div className="mono-label text-signal mb-10">04 / Numbers</div>
        <div className="grid grid-cols-2 gap-px bg-paper/20 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="bg-ink p-6 md:p-8">
              <div className="flex items-baseline gap-2">
                <span className="text-5xl md:text-7xl font-extrabold tracking-tighter tabular-nums">
                  {s.value}
                </span>
                <span className="mono-label text-signal">{s.unit}</span>
              </div>
              <div className="mt-4 mono-label text-paper/70">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
