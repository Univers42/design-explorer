import { Check } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { SERVICES } from "@/data"
import { cn } from "@/lib/utils"

const ACCENT: Record<string, { text: string; glow: string; bg: string; border: string; btn: string }> = {
  cyan: {
    text: "text-cyan",
    glow: "glow-cyan",
    bg: "bg-cyan/10",
    border: "border-cyan/30",
    btn: "border-cyan text-cyan hover:bg-cyan hover:text-[#04111a]",
  },
  magenta: {
    text: "text-magenta",
    glow: "glow-magenta",
    bg: "bg-magenta/10",
    border: "border-magenta/50",
    btn: "border-magenta bg-magenta text-[#04111a] hover:box-glow-magenta",
  },
  lime: {
    text: "text-lime",
    glow: "glow-lime",
    bg: "bg-lime/10",
    border: "border-lime/30",
    btn: "border-lime text-lime hover:bg-lime hover:text-[#04111a]",
  },
}

export function Services() {
  const go = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth", block: "start" })

  return (
    <section id="services" className="relative px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <FadeUp>
          <div className="text-center">
            <span className="font-mono text-[11px] tracking-[0.22em] text-lime glow-lime">
              // ENGAGEMENT_MODES
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              WAYS TO TEAM UP
            </h2>
            <p className="mx-auto mt-4 max-w-lg font-mono text-[13px] leading-relaxed text-ink-dim">
              Three modes, one operator. Pick the throughput your roadmap needs.
            </p>
          </div>
        </FadeUp>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const a = ACCENT[s.accent]
            return (
              <FadeUp key={s.name} delay={i * 0.08}>
                <div
                  className={cn(
                    "hud scanlines relative flex h-full flex-col overflow-hidden border bg-panel p-7 chamfer transition-all duration-300",
                    s.featured ? `${a.border} lg:-translate-y-3 box-glow-magenta` : "border-line",
                  )}
                >
                  {s.featured && (
                    <span className="absolute right-5 top-5 border border-magenta bg-magenta/15 px-2 py-0.5 font-mono text-[9px] tracking-[0.2em] text-magenta">
                      MOST_PICKED
                    </span>
                  )}
                  <div className="flex items-center gap-3">
                    <span className={cn("font-display text-sm font-bold", a.text)}>{s.code}</span>
                    <span className="h-px flex-1 bg-line" />
                  </div>
                  <h3
                    className={cn(
                      "mt-4 font-display text-2xl font-extrabold tracking-tight",
                      a.text,
                      a.glow,
                    )}
                  >
                    {s.name}
                  </h3>
                  <div className="mt-3 flex items-end gap-1">
                    <span className="font-display text-4xl font-bold text-ink">{s.price}</span>
                    <span className="mb-1 font-mono text-[12px] text-ink-faint">{s.cadence}</span>
                  </div>
                  <p className="mt-4 font-mono text-[13px] leading-[1.6] text-ink-dim">{s.blurb}</p>

                  <ul className="mt-6 flex-1 space-y-3">
                    {s.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2.5 font-mono text-[12.5px] text-ink/90">
                        <Check className={cn("mt-0.5 h-4 w-4 shrink-0", a.text)} strokeWidth={2} />
                        {perk}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={go}
                    className={cn(
                      "mt-7 cursor-pointer border px-5 py-3 chamfer-sm font-mono text-[12px] font-bold tracking-[0.16em] transition-all",
                      a.btn,
                    )}
                  >
                    INITIATE {s.name}
                  </button>
                </div>
              </FadeUp>
            )
          })}
        </div>
      </div>
    </section>
  )
}
