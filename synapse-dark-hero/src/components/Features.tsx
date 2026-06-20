import { FadeUp } from "./FadeUp"
import { features } from "@/data"

export function Features() {
  return (
    <section id="features" className="relative overflow-hidden py-24 sm:py-32">
      <div className="vapor-blob -left-20 top-40 h-72 w-72 bg-vapor-purple/30" />
      <div className="mx-auto max-w-7xl px-4">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-vapor-cyan neon-cyan">
            // The Platform
          </p>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            One grid to <span className="neon-pink">ship them all</span>
          </h2>
          <p className="mt-4 text-[#c8badf]">
            Every stage of delivery, wired into a single luminous pipeline.
            No glue scripts. No 3am pages. Just signal.
          </p>
        </FadeUp>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <FadeUp key={f.title} delay={i * 0.06}>
                <div className="vapor-card group h-full rounded-xl p-6 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-lg bg-gradient-to-br from-vapor-pink/30 to-vapor-cyan/30 text-vapor-cyan transition-transform duration-300 group-hover:scale-110">
                      <Icon className="size-5" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-vapor-purple/80">
                      {f.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#b9a8e0]">
                    {f.body}
                  </p>
                </div>
              </FadeUp>
            )
          })}
        </div>
      </div>
    </section>
  )
}
