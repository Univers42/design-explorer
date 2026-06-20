import { FadeUp } from "./FadeUp"
import { showcase, stats } from "@/data"

export function Showcase() {
  return (
    <section id="insights" className="relative overflow-hidden py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4">
        {/* Stats band */}
        <FadeUp>
          <div className="vapor-glass neon-ring grid grid-cols-2 gap-px overflow-hidden rounded-2xl md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-vapor-ink/40 px-6 py-8 text-center">
                <div className="font-display text-3xl font-extrabold vapor-chrome sm:text-4xl">
                  {s.value}
                </div>
                <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-vapor-cyan">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* Showcase rows */}
        <div className="mt-20 space-y-20" id="about">
          {showcase.map((row, i) => {
            const Icon = row.icon
            const flip = i % 2 === 1
            return (
              <FadeUp key={row.title}>
                <div
                  className={`grid items-center gap-10 lg:grid-cols-2 ${
                    flip ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.3em] text-vapor-mint">
                      {row.kicker}
                    </p>
                    <h3 className="mt-3 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                      {row.title}
                    </h3>
                    <p className="mt-4 max-w-md text-[#c8badf]">{row.body}</p>
                    <button
                      onClick={() =>
                        document
                          .querySelector("#pricing")
                          ?.scrollIntoView({ behavior: "smooth" })
                      }
                      className="mt-6 cursor-pointer font-mono text-sm uppercase tracking-wider text-vapor-cyan underline-offset-4 hover:underline neon-cyan"
                    >
                      Explore plans →
                    </button>
                  </div>

                  {/* visual panel */}
                  <div className="relative">
                    <div className="vapor-card relative aspect-[4/3] overflow-hidden rounded-2xl">
                      <div className="vapor-sunset-bg absolute inset-0 opacity-90" />
                      <div className="absolute bottom-0 left-0 right-0 h-1/2">
                        <div className="vapor-grid absolute inset-0" />
                      </div>
                      <div className="absolute inset-0 grid place-items-center">
                        <span className="grid size-24 place-items-center rounded-2xl bg-vapor-ink/50 text-white backdrop-blur neon-ring">
                          <Icon className="size-10" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeUp>
            )
          })}
        </div>
      </div>
    </section>
  )
}
