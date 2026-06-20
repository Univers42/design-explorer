import { STATS } from "@/data"

export function Stats() {
  return (
    <section className="px-4 py-10 sm:px-6">
      <div className="glass-strong mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-3xl md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="bg-white/5 px-6 py-8 text-center">
            <p className="font-serif-display text-4xl text-white sm:text-5xl">
              {s.value}
            </p>
            <p className="mt-1 text-xs text-white/65 sm:text-sm">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
