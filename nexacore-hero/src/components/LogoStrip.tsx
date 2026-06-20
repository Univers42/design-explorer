import { STATS } from "@/data"
import { FadeUp } from "./FadeUp"

const TRUSTED = ["NORTHWIND", "HELIOGRID", "VANTA LABS", "ATLAS RAIL", "MERIDIAN", "OXFORD CLOUD"]

export function LogoStrip() {
  return (
    <section id="trusted" className="relative px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <FadeUp className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted sk-engrave">
            Trusted on the operations floor of
          </p>
        </FadeUp>

        <FadeUp delay={0.05}>
          <div className="mt-7 grad-steel sk-inset tex-noise mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-8 gap-y-4 rounded-2xl border border-black/10 px-6 py-5">
            {TRUSTED.map((name) => (
              <span
                key={name}
                className="font-display text-base font-semibold tracking-wide text-foreground/55 sk-engrave"
              >
                {name}
              </span>
            ))}
          </div>
        </FadeUp>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {STATS.map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.06}>
              <div className="tex-brushed tex-noise sk-raised sk-gloss rounded-2xl border border-black/10 px-5 py-6 text-center">
                <p className="font-display text-3xl font-bold text-foreground sk-engrave">{s.value}</p>
                <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted">
                  {s.label}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
