import { STATS } from "@/data"
import { FadeUp } from "./FadeUp"

const ROT = ["rot-1", "rot-2", "rot-3", "rot-4"]

export function Stats() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {STATS.map((s, i) => (
          <FadeUp key={s.label} delay={i * 0.08}>
            <div
              className={`kraft-panel sketch-box shadow-stamp-kraft ${ROT[i]} flex h-full flex-col items-start p-5`}
            >
              <p className="font-display text-4xl font-extrabold text-ink sm:text-5xl">
                {s.value}
              </p>
              <p className="mt-2 font-mono-raw text-xs font-bold uppercase tracking-wide text-marker">
                {s.label}
              </p>
              <p className="mt-1 font-hand text-base text-clay">{s.sub}</p>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
