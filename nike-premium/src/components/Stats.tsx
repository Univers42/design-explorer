import { FadeUp } from "./FadeUp"
import { STATS } from "@/data"

export function Stats() {
  return (
    <section className="border-b border-white/10 bg-card/40 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.08}>
              <div className="text-center lg:text-left">
                <div className="text-4xl font-extrabold tracking-tight text-volt sm:text-5xl">
                  {s.value}
                </div>
                <div className="mt-2 text-sm text-muted-foreground">{s.label}</div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
