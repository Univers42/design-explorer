import { SERVICES } from "@/data"
import { Reveal } from "./Reveal"
import { SectionHead } from "./SectionHead"

export function Services() {
  return (
    <section id="services" className="bg-white">
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
        <SectionHead index="02" kicker="What We Do">
          A small set of
          <br />
          things, done right.
        </SectionHead>

        <div className="mt-14 grid grid-cols-1 border-l border-t border-black md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.no} delay={i * 0.06}>
              <article className="group flex h-full flex-col border-b border-r border-black p-7 transition-none hover:bg-black hover:text-white md:p-10">
                <div className="flex items-baseline justify-between">
                  <span className="mono-label text-neutral-400 group-hover:text-white/60">
                    {s.no}
                  </span>
                  <span className="font-display text-5xl font-black text-neutral-200 group-hover:text-white/20">
                    {s.no}
                  </span>
                </div>
                <h3 className="mt-8 font-display text-3xl font-bold tracking-tight md:text-4xl">
                  {s.title}
                </h3>
                <p className="mt-4 max-w-md font-body text-base leading-relaxed text-neutral-600 group-hover:text-white/70">
                  {s.desc}
                </p>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <li
                      key={t}
                      className="mono-label border border-black px-3 py-1 group-hover:border-white"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
