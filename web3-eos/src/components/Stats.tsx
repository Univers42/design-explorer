import { stats } from "@/data"
import { FadeUp } from "./FadeUp"

export function Stats() {
  return (
    <section id="start" className="relative mx-auto max-w-[1200px] px-6 py-20 md:px-10">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-[rgba(1,205,254,0.25)] bg-[rgba(1,205,254,0.12)] md:grid-cols-4">
        {stats.map((s, i) => (
          <FadeUp
            key={s.label}
            delay={i * 0.08}
            className="bg-[#0a0014] p-8 text-center"
          >
            <div className="font-display text-4xl font-extrabold text-sunset glow-pink md:text-5xl">
              {s.value}
            </div>
            <div className="mt-2 font-mono text-lg uppercase tracking-wider text-[var(--color-vapor-cyan)]">
              {s.label}
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
