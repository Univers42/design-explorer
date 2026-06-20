import { FEATURES } from "@/data"
import { Reveal } from "./Reveal"

export function Features() {
  return (
    <section id="features" className="bg-[#FDFDFD] py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#2563eb] bg-[#eef2ff] rounded-md">
              Features
            </span>
            <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight text-[#141414]">
              Everything you need to stay on top.
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              No clutter, no learning curve. Flat, fast tools that get out of
              your way so the work gets done.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-px bg-black/[0.08] rounded-2xl overflow-hidden border border-black/[0.08] sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Icon = f.icon
            return (
              <Reveal key={f.title} delay={i * 0.05}>
                <div className="group h-full bg-white p-8 hover:bg-[#fafbff] flat-trans">
                  <span
                    className="grid place-items-center w-12 h-12 rounded-xl"
                    style={{ backgroundColor: f.color }}
                  >
                    <Icon className="w-6 h-6 text-white" strokeWidth={2.2} />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-[#141414]">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-gray-500">
                    {f.body}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
