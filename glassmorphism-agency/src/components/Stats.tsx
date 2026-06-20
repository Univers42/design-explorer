import { FadeUp } from "@/components/FadeUp"
import { stats } from "@/data"

export function Stats() {
  return (
    <section className="px-5 py-10">
      <FadeUp className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl glass md:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-white/[0.02] px-6 py-10 text-center"
            >
              <div className="text-4xl font-bold text-gradient-brand md:text-5xl">
                {s.value}
              </div>
              <div className="mt-2 text-sm text-white/55">{s.label}</div>
            </div>
          ))}
        </div>
      </FadeUp>
    </section>
  )
}
