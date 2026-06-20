import { features } from "@/data"
import { FadeUp } from "./FadeUp"
import { cn } from "@/lib/utils"

const accentMap = {
  cyan: "text-[var(--color-vapor-cyan)] shadow-[0_0_18px_rgba(1,205,254,0.55)]",
  pink: "text-[var(--color-vapor-pink)] shadow-[0_0_18px_rgba(255,113,206,0.55)]",
  purple: "text-[var(--color-vapor-purple)] shadow-[0_0_18px_rgba(185,103,255,0.55)]",
  mint: "text-[var(--color-vapor-mint)] shadow-[0_0_18px_rgba(5,255,161,0.55)]",
}

export function Features() {
  return (
    <section id="features" className="relative mx-auto max-w-[1200px] px-6 py-24 md:px-10">
      <FadeUp className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-xl uppercase tracking-[0.3em] text-[var(--color-vapor-cyan)] glow-cyan">
          {"// the network"}
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold text-chrome md:text-5xl">
          Built for creators who move with purpose
        </h2>
        <p className="mt-4 text-white/65">
          Resilience, speed and scale — the primitives you need to build seamless
          on-chain experiences at the speed of culture.
        </p>
      </FadeUp>

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => {
          const Icon = f.icon
          return (
            <FadeUp key={f.title} delay={(i % 3) * 0.08}>
              <article className="vapor-card group h-full p-7">
                <div
                  className={cn(
                    "mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5",
                    accentMap[f.accent]
                  )}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {f.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  {f.desc}
                </p>
              </article>
            </FadeUp>
          )
        })}
      </div>
    </section>
  )
}
