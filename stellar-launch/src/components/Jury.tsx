import { jury } from "@/data"
import { Reveal } from "./Reveal"

export function Jury() {
  return (
    <section id="jury" className="scroll-mt-28 px-3 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-700 uppercase tracking-[0.3em] text-clay-violet-deep">
            [ the jury ]
          </span>
          <h2 className="font-display mt-4 text-4xl font-700 leading-tight text-clay-ink sm:text-6xl">
            Judged by people who&apos;ve <span className="text-gradient-clay">built</span>
          </h2>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {jury.map((j, i) => (
            <Reveal key={j.name} delay={i * 0.08}>
              <div className="clay-soft flex flex-col items-center rounded-[36px] p-7 text-center">
                <span
                  className="clay-chip mb-5 flex h-20 w-20 items-center justify-center rounded-full font-display text-2xl font-700 text-white"
                  style={{ ["--c1" as string]: j.c1, ["--c2" as string]: j.c2 }}
                >
                  {j.initials}
                </span>
                <h3 className="text-lg font-700 text-clay-ink">{j.name}</h3>
                <p className="mt-1 text-sm font-500 text-clay-muted">{j.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
