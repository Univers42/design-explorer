import { FadeUp } from "./FadeUp"
import { features } from "@/data"
import { cn } from "@/lib/utils"

const channelGlow: Record<string, string> = {
  r: "group-hover:shadow-[0_0_30px_rgba(255,0,60,0.35)] text-chan-r",
  g: "group-hover:shadow-[0_0_30px_rgba(0,255,133,0.30)] text-chan-g",
  b: "group-hover:shadow-[0_0_30px_rgba(43,107,255,0.35)] text-chan-b",
}

export function Features() {
  return (
    <section id="features" className="relative bg-black py-24 sm:py-32">
      <div className="dt-grid absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-cyan">
            // capabilities
          </span>
          <h2 className="mt-4 font-display text-4xl leading-tight text-white sm:text-6xl">
            <span className="rgb-split">Every channel,</span> aligned
          </h2>
          <p className="mt-5 text-lg text-white/60">
            DigiTwist splits the work the way light splits through a lens — and
            recombines it into a site that just works.
          </p>
        </FadeUp>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <FadeUp key={f.title} delay={i * 0.06}>
                <div className="group relative h-full bg-ink-2 p-8 transition-colors duration-300 hover:bg-[#0a0a12]">
                  <div
                    className={cn(
                      "rgb-box mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-black transition-all duration-300",
                      channelGlow[f.channel]
                    )}
                  >
                    <Icon className="size-6" />
                  </div>
                  <h3 className="glitch-hover mb-2 text-xl font-semibold text-white">
                    {f.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-white/55">
                    {f.body}
                  </p>
                  <span className="absolute right-6 top-6 font-mono text-xs text-white/20">
                    0{i + 1}
                  </span>
                </div>
              </FadeUp>
            )
          })}
        </div>
      </div>
    </section>
  )
}
