import { PROCESS } from "@/data"
import { Reveal } from "./Reveal"
import { SectionHead } from "./SectionHead"

export function Process() {
  return (
    <section id="process" className="bg-neutral-100">
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
        <SectionHead index="03" kicker="How It Works">
          From brief
          <br />
          to shipped.
        </SectionHead>

        <div className="mt-14 grid grid-cols-1 gap-px bg-black md:grid-cols-4">
          {PROCESS.map((p, i) => (
            <Reveal key={p.no} delay={i * 0.07}>
              <div className="flex h-full flex-col bg-white p-7 md:p-8">
                <span className="font-display text-6xl font-black leading-none">
                  {p.no}
                </span>
                <div className="mt-6 rule-thin pt-5">
                  <h3 className="font-display text-2xl font-bold tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-3 font-body text-base leading-relaxed text-neutral-600">
                    {p.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
