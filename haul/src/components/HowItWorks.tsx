import { STEPS } from "@/data"
import { Reveal } from "./Reveal"

export function HowItWorks() {
  return (
    <section id="tracking" className="border-b-[5px] border-ink bg-ink text-paper">
      <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <p className="font-mono text-sm font-bold uppercase tracking-[0.4em] text-acid">
            // The route
          </p>
          <h2 className="mt-3 font-display text-5xl leading-[0.9] text-paper sm:text-6xl lg:text-7xl">
            FOUR STEPS.
            <br />
            ZERO MYSTERY.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-0 border-[3px] border-paper sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.no} delay={i * 0.06}>
              <div className="h-full border-b-[3px] border-paper p-6 last:border-b-0 sm:border-r-[3px] lg:border-b-0">
                <span className="inline-block bg-acid px-3 py-1 font-display text-3xl text-ink">
                  {s.no}
                </span>
                <h3 className="mt-5 font-display text-2xl text-paper">
                  {s.title}
                </h3>
                <p className="mt-2 font-sans leading-snug text-paper/70">
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
