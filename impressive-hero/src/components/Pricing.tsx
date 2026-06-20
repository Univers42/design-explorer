import { Check } from "lucide-react"
import Reveal from "./Reveal"
import { tiers } from "@/data"
import { cn } from "@/lib/utils"

export default function Pricing() {
  const go = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="advisory" className="relative px-5 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono-rf text-[11px] uppercase tracking-[0.34em] text-cyan">
            // 04 — Advisory
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-black uppercase leading-tight text-white sm:text-4xl lg:text-5xl">
            Pick your <span className="neon-pink">trajectory</span>.
          </h2>
          <p className="mt-5 max-w-xl font-mono-rf text-sm text-muted-foreground sm:text-base">
            Three ways to fly with VEX. Velocity is where most founders launch.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 110}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-md p-7 transition-all duration-300",
                  t.highlight
                    ? "rf-panel glow-pink lg:-translate-y-3"
                    : "rf-panel hover:glow-cyan"
                )}
              >
                {t.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-sm bg-pink px-3 py-1 font-mono-rf text-[9px] font-bold uppercase tracking-[0.25em] text-primary-foreground glow-pink">
                    Most Deployed
                  </span>
                )}
                <h3 className="font-display text-lg font-black uppercase tracking-[0.18em] text-white">
                  {t.name}
                </h3>
                <p className="mt-1 font-mono-rf text-xs text-muted-foreground">
                  {t.blurb}
                </p>
                <div className="mt-5 flex items-end gap-1">
                  <span
                    className={cn(
                      "font-display text-4xl font-black",
                      t.highlight ? "neon-pink" : "neon-cyan"
                    )}
                  >
                    {t.price}
                  </span>
                  <span className="mb-1 font-mono-rf text-xs text-muted-foreground">
                    {t.cadence}
                  </span>
                </div>

                <div className="mt-5 scanline-divider w-full" />

                <ul className="mt-5 flex-1 space-y-3">
                  {t.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 font-mono-rf text-sm text-foreground/90"
                    >
                      <Check
                        className={cn(
                          "mt-0.5 size-4 shrink-0",
                          t.highlight ? "text-pink" : "text-cyan"
                        )}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={go}
                  className={cn(
                    "mt-7 w-full rounded-sm py-3 font-mono-rf text-xs font-bold uppercase tracking-[0.2em] transition-transform hover:scale-[1.03] active:scale-95 cursor-pointer",
                    t.highlight
                      ? "bg-pink text-primary-foreground glow-pink"
                      : "border border-[rgba(0,240,255,0.4)] text-cyan hover:bg-cyan/10"
                  )}
                >
                  {t.cta}
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
