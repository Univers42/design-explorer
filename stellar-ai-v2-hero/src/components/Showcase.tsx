import { STEPS, STATS } from "@/data"
import { Reveal } from "./Reveal"

export function Showcase() {
  return (
    <section
      id="showcase"
      className="relative scroll-mt-24 overflow-hidden border-y-[3px] border-bau-ink bg-bau-blue px-4 py-20 text-bau-paper sm:px-6 sm:py-28"
    >
      <div className="bau-dots pointer-events-none absolute inset-0 opacity-10" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-16 -top-16 size-72 rounded-full border-[3px] border-bau-paper/30" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl">
        <Reveal className="mb-14 max-w-3xl">
          <span className="inline-flex items-center gap-2 border-[2px] border-bau-paper bg-bau-yellow px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-bau-ink">
            How it works
          </span>
          <h2 className="mt-4 text-[clamp(2.2rem,6vw,4rem)]">
            Three moves.
            <br />
            <span className="text-bau-yellow">One system.</span>
          </h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.no} delay={i * 0.08}>
              <div className="relative h-full border-[3px] border-bau-ink bg-bau-paper p-7 text-bau-ink shadow-[8px_8px_0px_0px_#141414]">
                <span className="font-display text-6xl font-extrabold text-bau-red">
                  {s.no}
                </span>
                <h3 className="mt-3 text-2xl">{s.title}</h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-bau-ink/75">
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* stats strip */}
        <Reveal delay={0.1}>
          <div className="mt-14 grid grid-cols-2 gap-px border-[3px] border-bau-ink bg-bau-ink md:grid-cols-4">
            {STATS.map((st) => (
              <div
                key={st.label}
                className="bg-bau-paper px-5 py-6 text-center text-bau-ink"
              >
                <div className="font-display text-3xl font-extrabold sm:text-4xl">
                  {st.value}
                </div>
                <div className="mt-1 font-mono text-[11px] font-bold uppercase tracking-widest text-bau-ink/70">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
