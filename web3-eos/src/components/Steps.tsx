import { steps } from "@/data"
import { FadeUp } from "./FadeUp"

export function Steps() {
  return (
    <section
      id="developers"
      className="relative overflow-hidden border-y border-[rgba(185,103,255,0.2)] bg-[#0d0020] py-24"
    >
      {/* faint perspective grid */}
      <div className="vapor-grid opacity-40" />
      <div className="relative mx-auto max-w-[1200px] px-6 md:px-10">
        <FadeUp className="text-center">
          <p className="font-mono text-xl uppercase tracking-[0.3em] text-[var(--color-vapor-pink)] glow-pink">
            {"// ship in 3"}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-chrome md:text-5xl">
            From zero to on-chain
          </h2>
        </FadeUp>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <FadeUp key={s.no} delay={i * 0.1}>
              <div className="vapor-card h-full p-8">
                <span className="font-display text-6xl font-extrabold text-transparent [-webkit-text-stroke:1px_var(--color-vapor-cyan)]">
                  {s.no}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-white glow-cyan">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  {s.desc}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
