import { Check } from "lucide-react"
import { TIERS } from "@/data"
import { FadeUp } from "./FadeUp"
import { cn } from "@/lib/utils"

export function Pricing() {
  const go = () =>
    document.querySelector("#comms")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="license" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
      <FadeUp>
        <div className="mb-3 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-neon-cyan shadow-[0_0_8px_rgba(21,240,255,0.8)]" />
          <span className="hud-label">03 // License grid</span>
          <span className="h-px w-10 bg-neon-cyan shadow-[0_0_8px_rgba(21,240,255,0.8)]" />
        </div>
        <h2 className="text-center font-display text-3xl font-800 uppercase text-ink sm:text-4xl">
          Pick your <span className="neon-cyan">clearance</span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-center text-ink-dim">
          One price, one cycle, no fine print buried in the static. Upgrade or
          eject any time.
        </p>
      </FadeUp>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {TIERS.map((t, i) => (
          <FadeUp key={t.name} delay={i * 0.08}>
            <div
              className={cn(
                "neon-panel relative flex h-full flex-col rounded-md p-7",
                t.featured && "neon-panel--pink lg:-translate-y-3 lg:scale-[1.03]",
              )}
            >
              {t.featured && (
                <span className="pulse-dot absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-neon-pink/60 bg-void px-4 py-1 font-mono text-[0.6rem] uppercase tracking-[0.25em] text-neon-pink">
                  Most engaged
                </span>
              )}
              <div className="font-mono text-xs uppercase tracking-[0.3em] text-ink-faint">
                {t.name}
              </div>
              <div className="mt-4 flex items-end gap-1">
                <span
                  className={cn(
                    "font-display text-4xl font-900",
                    t.featured ? "neon-pink" : "neon-cyan",
                  )}
                >
                  {t.price}
                </span>
                <span className="mb-1.5 font-mono text-sm text-ink-faint">{t.period}</span>
              </div>
              <p className="mt-3 text-sm text-ink-dim">{t.blurb}</p>

              <ul className="mt-6 flex-1 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-ink-dim">
                    <Check
                      className={cn(
                        "mt-0.5 h-4 w-4 shrink-0",
                        t.featured ? "text-neon-pink" : "text-neon-cyan",
                      )}
                    />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={go}
                className={cn(
                  "mt-8 cursor-pointer rounded-sm px-5 py-3 text-xs",
                  t.featured ? "btn-neon" : "btn-ghost-neon",
                )}
              >
                {t.cta}
              </button>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
