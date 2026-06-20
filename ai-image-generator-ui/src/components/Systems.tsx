import { SYSTEMS } from "@/data"
import { FadeUp } from "@/components/FadeUp"
import { Corners, Eyebrow } from "@/components/HudBits"
import { cn } from "@/lib/utils"

const ACCENT: Record<string, { text: string; border: string; glow: string }> = {
  cyan: { text: "text-cyan", border: "border-cyan/40", glow: "group-hover:shadow-[0_0_30px_rgba(0,229,255,0.18)]" },
  lime: { text: "text-lime", border: "border-lime/40", glow: "group-hover:shadow-[0_0_30px_rgba(125,255,138,0.16)]" },
  amber: { text: "text-amber", border: "border-amber/40", glow: "group-hover:shadow-[0_0_30px_rgba(255,176,32,0.16)]" },
}

export function Systems() {
  return (
    <section id="systems" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">CORE SYSTEMS · MODULE ARRAY</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Built for <span className="text-cyan text-glow">speed</span> &amp; quality
          </h2>
          <p className="mt-4 font-mono text-sm text-muted">
            Everything you need to go from idea to image — every subsystem
            exposed on the heads-up display.
          </p>
        </FadeUp>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SYSTEMS.map((s, i) => {
            const a = ACCENT[s.accent]
            const Icon = s.icon
            return (
              <FadeUp key={s.id} delay={i * 0.06}>
                <article
                  className={cn(
                    "hud-panel chamfer group relative h-full p-6 transition-all duration-300",
                    a.glow
                  )}
                >
                  <Corners />
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "grid h-11 w-11 place-items-center border bg-void/60 transition-colors",
                        a.border,
                        a.text
                      )}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <span className="font-mono text-[0.65rem] tracking-[0.2em] text-faint">
                      {s.id}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 font-mono text-[0.78rem] leading-relaxed text-muted">
                    {s.desc}
                  </p>

                  <div className="mt-5 flex gap-3 border-t border-cyan/10 pt-4">
                    {s.metrics.map((m) => (
                      <div key={m.k} className="flex-1">
                        <div className="font-mono text-[0.6rem] tracking-widest text-faint">
                          {m.k}
                        </div>
                        <div className={cn("font-display text-base font-bold", a.text)}>
                          {m.v}
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              </FadeUp>
            )
          })}
        </div>
      </div>
    </section>
  )
}
