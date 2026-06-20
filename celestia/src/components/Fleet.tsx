import { FadeUp } from "@/components/FadeUp"
import { SectionLabel } from "@/components/SectionLabel"
import { FLEET } from "@/data"
import { cn } from "@/lib/utils"

function statusColor(s: string) {
  if (s === "NOMINAL") return "text-hud"
  if (s === "TRANSFER") return "text-amber"
  return "text-alert"
}

export function Fleet() {
  return (
    <section id="fleet" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <FadeUp className="max-w-2xl">
          <SectionLabel index="03" title="ACTIVE FLEET" />
          <h2 className="font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl lg:text-5xl">
            Live status across the{" "}
            <span className="text-hud glow-text-soft">constellation</span>.
          </h2>
        </FadeUp>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {FLEET.map((v, i) => (
            <FadeUp key={v.code} delay={i * 0.1}>
              <article className="hud-panel hud-bracket scanlines chamfer group relative h-full p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.2em] text-ink-dim uppercase">
                      {v.type}
                    </div>
                    <h3 className="mt-1 font-display text-xl font-bold tracking-wide text-ink">
                      {v.code}
                    </h3>
                  </div>
                  <span
                    className={cn(
                      "flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] uppercase",
                      statusColor(v.status)
                    )}
                  >
                    <span className="size-1.5 rounded-full bg-current anim-blink" />
                    {v.status}
                  </span>
                </div>

                {/* readouts */}
                <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line">
                  <div className="hud-panel px-4 py-3">
                    <div className="font-mono text-[9px] tracking-[0.2em] text-ink-dim uppercase">
                      ALTITUDE
                    </div>
                    <div className="font-display text-base font-semibold text-ink">
                      {v.altitude}
                    </div>
                  </div>
                  <div className="hud-panel px-4 py-3">
                    <div className="font-mono text-[9px] tracking-[0.2em] text-ink-dim uppercase">
                      INCLINATION
                    </div>
                    <div className="font-display text-base font-semibold text-ink">
                      {v.incl}
                    </div>
                  </div>
                </div>

                {/* signal bar */}
                <div className="mt-5">
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-ink-dim uppercase">
                    <span>SIGNAL STRENGTH</span>
                    <span className="text-hud">{v.metric}%</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden bg-void">
                    <div
                      className="h-full bg-gradient-to-r from-holo to-hud shadow-[0_0_10px_rgba(0,240,255,0.5)]"
                      style={{ width: `${v.metric}%` }}
                    />
                  </div>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
