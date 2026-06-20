import { SOLUTIONS } from "@/data"
import { Reveal } from "./Reveal"
import { ArrowRight } from "lucide-react"

export function Solutions() {
  return (
    <section id="solutions" className="bg-[#141414] py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#FFF188] bg-white/10 rounded-md">
              Solutions
            </span>
            <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight text-white">
              One workspace, every way of working.
            </h2>
            <p className="mt-4 text-lg text-gray-400">
              Prioritize bends to your process — whether you are a team of one or
              a team of fifty.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {SOLUTIONS.map((s, i) => {
            const Icon = s.icon
            return (
              <Reveal key={s.title} delay={i * 0.08}>
                <div
                  className="group h-full rounded-2xl p-8 flat-trans"
                  style={{ backgroundColor: s.color }}
                >
                  <span className="grid place-items-center w-12 h-12 rounded-xl bg-white/15">
                    <Icon className="w-6 h-6 text-white" strokeWidth={2.2} />
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold text-white">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/85">
                    {s.body}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-white group-hover:gap-2.5 flat-trans">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
