import { STATS } from "@/data"
import { Reveal } from "./Reveal"

export function Stats() {
  return (
    <section className="border-b-4 border-black bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-black md:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.08}
            className="flex flex-col gap-2 border-b border-black p-8 md:border-b-0 md:p-10"
          >
            <span className="font-display text-5xl font-black tracking-tight md:text-6xl">
              {s.value}
            </span>
            <span className="label text-neutral-500">{s.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
