import { Reveal } from "@/components/Reveal"
import { PROCESS } from "@/data"

export function Process() {
  return (
    <section id="process" className="relative bg-[#05070d] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-white/45">
            How we work
          </p>
          <h2 className="max-w-3xl font-heading text-4xl text-white text-balance sm:text-6xl">
            A calm, four-step path to launch.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.08}>
              <div className="liquid-glass h-full rounded-3xl p-7">
                <div className="font-heading text-5xl text-white/30">
                  {p.step}
                </div>
                <h3 className="mt-5 font-heading text-2xl text-white">
                  {p.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/65 text-pretty">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
