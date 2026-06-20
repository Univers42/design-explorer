import { Check } from "lucide-react"
import { PLANS } from "@/data"
import { FadeUp } from "@/components/FadeUp"
import { Corners, Eyebrow } from "@/components/HudBits"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const ACCENT: Record<string, { text: string; ring: string; check: string }> = {
  muted: { text: "text-muted", ring: "", check: "text-muted" },
  cyan: { text: "text-cyan", ring: "border-cyan/60 box-glow", check: "text-cyan" },
  amber: { text: "text-amber", ring: "", check: "text-amber" },
}

export function Plans() {
  return (
    <section id="plans" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <Eyebrow marker="alert" className="justify-center">
            ACCESS TIERS · DEPLOYMENT LEVELS
          </Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Choose your <span className="text-cyan text-glow">clearance</span>
          </h2>
          <p className="mt-4 font-mono text-sm text-muted">
            Scale from a free recon boot to a full mission-grade GPU cluster.
          </p>
        </FadeUp>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => {
            const a = ACCENT[p.accent]
            return (
              <FadeUp key={p.name} delay={i * 0.08} className="h-full">
                <div
                  className={cn(
                    "hud-panel chamfer relative flex h-full flex-col p-7 transition-all duration-300",
                    a.ring,
                    p.featured && "lg:-translate-y-3"
                  )}
                >
                  <Corners />
                  {p.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 chamfer-sm bg-cyan px-3 py-1 font-mono text-[0.6rem] font-bold uppercase tracking-[0.2em] text-void shadow-[0_0_18px_rgba(0,229,255,0.5)]">
                      ◆ Recommended
                    </span>
                  )}

                  <div className="flex items-center justify-between">
                    <h3 className={cn("font-display text-xl font-extrabold tracking-[0.15em]", a.text)}>
                      {p.name}
                    </h3>
                    <span className="font-mono text-[0.6rem] tracking-widest text-faint">
                      TIER·{String(i).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-muted">{p.tagline}</p>

                  <div className="mt-6 flex items-baseline gap-1">
                    {p.price !== "—" && <span className="font-display text-2xl text-muted">$</span>}
                    <span className="font-display text-5xl font-extrabold text-ink">
                      {p.price}
                    </span>
                    <span className="font-mono text-xs text-faint">{p.unit}</span>
                  </div>

                  <ul className="mt-7 flex-1 space-y-3">
                    {p.specs.map((s) => (
                      <li key={s} className="flex items-start gap-2.5 font-mono text-[0.78rem] text-ink/90">
                        <Check className={cn("mt-0.5 h-3.5 w-3.5 shrink-0", a.check)} strokeWidth={2.5} />
                        {s}
                      </li>
                    ))}
                  </ul>

                  <Button
                    asChild
                    variant={p.featured ? "default" : "outline"}
                    className="mt-8 w-full"
                  >
                    <a href="#deploy">{p.cta}</a>
                  </Button>
                </div>
              </FadeUp>
            )
          })}
        </div>
      </div>
    </section>
  )
}
