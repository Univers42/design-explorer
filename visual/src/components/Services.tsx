import { Reveal } from "./Reveal"
import { SplitText } from "./SplitText"
import { SERVICES } from "@/data"

export function Services() {
  return (
    <section id="services" className="relative border-t border-line bg-ink-2 py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="max-w-2xl">
          <span className="kicker text-accent">What we do</span>
          <h2 className="section-title mt-4">
            <SplitText text="SERVICES" className="text-fill-kinetic" />
          </h2>
          <Reveal>
            <p className="mt-5 font-body text-paper-dim">
              Every engagement starts with one question: which word should move? From there we
              build the system around it.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.no} delay={i * 70} className="group relative overflow-hidden bg-ink p-8 transition-colors hover:bg-ink-2 md:p-10">
              <span className="font-mono text-sm text-paper-dim">{s.no} /</span>
              <h3 className="mt-5 font-display text-2xl font-bold uppercase leading-none tracking-tight transition-transform duration-300 group-hover:-translate-y-0.5 md:text-3xl">
                {s.title}
              </h3>
              <p className="mt-4 font-body text-paper-dim">{s.desc}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <li key={t} className="border border-line px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-paper/80 transition-colors group-hover:border-accent group-hover:text-accent">
                    {t}
                  </li>
                ))}
              </ul>
              {/* kinetic underline that grows on hover */}
              <span className="absolute bottom-0 left-0 h-1 w-0 bg-accent transition-all duration-500 group-hover:w-full" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
