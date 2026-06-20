import { Reveal } from "./Reveal"
import { stats } from "@/data"

export function Stats() {
  return (
    <section className="px-5 py-10 sm:px-10">
      <div className="mx-auto grid max-w-[1100px] grid-cols-2 gap-5 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06}>
            <div className="neu-raised h-full rounded-soft px-5 py-7 text-center">
              <div className="bg-gradient-to-b from-violet-soft to-violet-deep bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-2 text-[13px] leading-snug text-ink-soft">{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
