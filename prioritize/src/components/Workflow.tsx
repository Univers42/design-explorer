import { WORKFLOW, STATS } from "@/data"
import { Reveal } from "./Reveal"

export function Workflow() {
  return (
    <section id="workflow" className="bg-[#FDFDFD] py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#f97316] bg-[#fff1e6] rounded-md">
              How it works
            </span>
            <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight text-[#141414]">
              From scattered to shipped in three steps.
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {WORKFLOW.map((w, i) => (
            <Reveal key={w.step} delay={i * 0.1}>
              <div className="relative h-full bg-white rounded-2xl border border-black/[0.08] p-8">
                <span
                  className="inline-grid place-items-center w-14 h-14 rounded-xl text-white text-xl font-bold"
                  style={{ backgroundColor: w.color }}
                >
                  {w.step}
                </span>
                <h3 className="mt-6 text-2xl font-semibold text-[#141414]">
                  {w.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-gray-500">
                  {w.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Flat stat strip — color-blocked */}
        <Reveal>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-black/[0.08] rounded-2xl overflow-hidden border border-black/[0.08]">
            {STATS.map((s) => (
              <div key={s.label} className="bg-white px-6 py-8 text-center">
                <div
                  className="text-4xl font-bold tracking-tight"
                  style={{ color: s.color }}
                >
                  {s.value}
                </div>
                <div className="mt-2 text-sm text-gray-500">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
