import { STATS } from "@/data"
import { Reveal } from "./Reveal"

export function Stats() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8">
        <div className="grid grid-cols-2 divide-black border-b border-black md:grid-cols-4 md:divide-x">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="border-black px-2 py-10 text-center md:py-14 [&:nth-child(odd)]:border-r md:[&:nth-child(odd)]:border-r-0 [&:nth-child(-n+2)]:border-b md:[&:nth-child(-n+2)]:border-b-0">
                <div className="font-display text-5xl font-black tracking-tight md:text-6xl">
                  {s.value}
                </div>
                <div className="mono-label mt-3 text-neutral-500">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
