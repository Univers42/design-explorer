import { FadeUp } from "./FadeUp"
import { VideoBg } from "./VideoBg"
import { STATS } from "@/data"

export function Stack() {
  return (
    <section id="stack" className="relative px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <FadeUp>
          <div className="hud scanlines relative overflow-hidden border border-cyan/25 bg-void chamfer">
            <VideoBg src="/bg-software.mp4" tint="cyan" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-void via-void/80 to-void/55" />
            <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:p-16">
              <div>
                <span className="font-mono text-[11px] tracking-[0.22em] text-cyan glow-cyan">
                  // OPERATING_STACK
                </span>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
                  RENDER PIPELINE
                </h2>
                <p className="mt-4 max-w-md font-mono text-[13px] leading-[1.7] text-ink-dim">
                  A tight toolchain, run daily. Design, motion, and code in one
                  loop — so what gets prototyped is what gets shipped.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 self-center">
                {STATS.map((s) => (
                  <div
                    key={s.label}
                    className="border border-line bg-void/60 p-4 chamfer-sm text-center backdrop-blur"
                  >
                    <div className="font-display text-2xl font-bold text-cyan glow-cyan sm:text-3xl">
                      {s.value}
                    </div>
                    <div className="mt-2 font-mono text-[10px] uppercase leading-tight tracking-[0.12em] text-ink-faint">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
