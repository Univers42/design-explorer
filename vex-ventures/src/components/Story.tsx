import { PILLARS, STATS } from "@/data"
import { Reveal } from "./Reveal"

const rot = ["rot-1", "rot-2", "rot-3"]
const shadow = ["shadow-kraft", "shadow-marker", "shadow-red"]

export function Story() {
  return (
    <section id="story" className="relative px-6 py-20 md:px-12 lg:px-16 lg:py-28">
      {/* section header — scrawled, taped note */}
      <Reveal className="mb-14 max-w-3xl">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-kraft-deep">
          The story
        </span>
        <h2 className="font-hand mt-3 text-4xl font-bold leading-[1.05] text-marker md:text-5xl lg:text-6xl">
          A studio that <span className="highlight">refuses</span> to look finished.
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-pencil">
          VEX is three things in one room: capital, an in-house build squad, and
          the kind of advice you only get from people who have shipped the
          unfinished thing themselves. We show the working.
        </p>
      </Reveal>

      {/* three pillars as taped index cards */}
      <div className="grid gap-8 md:grid-cols-3">
        {PILLARS.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.08}>
            <article
              id={p.id}
              className={`ink-box ${rot[i]} ${shadow[i]} group h-full scroll-mt-28 bg-paper p-6 transition-transform hover:-translate-y-1 hover:rotate-0`}
            >
              <span className="tape rot-4 -right-2 -top-3" aria-hidden />
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-5xl font-bold text-paper-2 [-webkit-text-stroke:1.5px_var(--color-marker)]">
                  {p.no}
                </span>
                <span className="scribble-underline font-mono text-xs uppercase tracking-widest text-redink">
                  {p.tag}
                </span>
              </div>
              <h3 className="font-hand mt-4 text-2xl font-bold text-marker">
                {p.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-pencil">{p.body}</p>
              <p className="mt-5 inline-block border-2 border-dashed border-kraft-deep px-3 py-1 font-mono text-[11px] text-kraft-deep">
                {p.note}
              </p>
            </article>
          </Reveal>
        ))}
      </div>

      {/* stats strip */}
      <Reveal delay={0.1}>
        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden border-2 border-marker bg-marker md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="bg-paper px-5 py-7 text-center">
              <div className="font-hand text-4xl font-bold text-marker md:text-5xl">
                {s.value}
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-widest text-pencil">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
