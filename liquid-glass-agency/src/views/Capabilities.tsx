import { Reveal } from "@/components/Reveal"
import { CAPABILITIES } from "@/data"

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative bg-[#070a14] py-24 sm:py-32"
    >
      {/* ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="lx-aurora lx-aurora-2 absolute opacity-30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-white/45">
            Capabilities
          </p>
          <h2 className="max-w-3xl font-heading text-4xl text-white text-balance sm:text-6xl">
            Everything a modern brand needs to feel inevitable.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((c, i) => {
            const Icon = c.icon
            return (
              <Reveal key={c.title} delay={(i % 3) * 0.08}>
                <div className="liquid-glass group h-full rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1">
                  <div className="grid size-12 place-items-center rounded-2xl bg-white/10 text-white transition-colors group-hover:bg-white/20">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="mt-6 font-heading text-2xl text-white">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/65 text-pretty">
                    {c.body}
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
