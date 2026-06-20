import { Reveal } from "./Reveal"
import { SplitText } from "./SplitText"
import { Marquee } from "./Marquee"
import { PROCESS, STATS } from "@/data"

export function Process() {
  return (
    <section id="process" className="relative border-t border-line bg-ink">
      {/* big scrolling band */}
      <div className="border-b border-line py-6">
        <Marquee
          items={["DESIGN", "ANIMATE", "SCORE", "GRADE", "SHIP"]}
          reverse
          className="font-display text-3xl font-bold uppercase tracking-tight text-outline md:text-6xl"
          itemClassName="mx-10"
        />
      </div>

      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="max-w-2xl">
          <span className="kicker text-accent">How we work</span>
          <h2 className="section-title mt-4">
            <SplitText text="PROCESS" />
          </h2>
        </div>

        <div className="mt-14 grid gap-px border border-line bg-line md:grid-cols-4">
          {PROCESS.map((p, i) => (
            <Reveal key={p.step} delay={i * 80} className="group bg-ink p-7 md:p-8">
              <span className="font-mono text-xs text-paper-dim">{p.step}</span>
              <h3 className="mt-6 font-display text-xl font-bold uppercase tracking-tight text-accent transition-transform duration-300 group-hover:translate-y-[-2px]">
                {p.title}
              </h3>
              <p className="mt-3 font-body text-sm text-paper-dim">{p.body}</p>
            </Reveal>
          ))}
        </div>

        {/* kinetic stats */}
        <div className="mt-16 grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.k} delay={i * 70} className="bg-ink p-7 text-center md:p-9">
              <div className="font-display text-4xl font-bold leading-none text-fill-kinetic md:text-6xl">
                {s.v}
              </div>
              <div className="label mt-3">{s.k}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
