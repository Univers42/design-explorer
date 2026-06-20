import { FadeUp } from "@/components/FadeUp"
import { stats } from "@/data"

export function Stats() {
  return (
    <section className="px-5 py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/5 md:grid-cols-4">
        {stats.map((s, i) => (
          <FadeUp
            key={s.label}
            delay={i * 0.08}
            className="bg-background/40 p-8 text-center backdrop-blur-sm"
          >
            <div className="hero-gradient-text text-display text-4xl font-semibold md:text-5xl">
              {s.value}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
