import { FEATURES } from "@/data"
import { FadeUp } from "./FadeUp"
import { cn } from "@/lib/utils"

const ACCENT: Record<string, string> = {
  cyan: "text-neon-cyan border-neon-cyan/50 shadow-[0_0_18px_rgba(21,240,255,0.45)]",
  pink: "text-neon-pink border-neon-pink/50 shadow-[0_0_18px_rgba(255,46,151,0.45)]",
  blue: "text-neon-blue border-neon-blue/50 shadow-[0_0_18px_rgba(43,107,255,0.45)]",
}

export function Features() {
  return (
    <section id="modules" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
      <FadeUp>
        <div className="mb-3 flex items-center gap-3">
          <span className="h-px w-10 bg-neon-cyan shadow-[0_0_8px_rgba(21,240,255,0.8)]" />
          <span className="hud-label">02 // Onboard modules</span>
        </div>
        <h2 className="max-w-2xl font-display text-3xl font-800 uppercase leading-tight text-ink sm:text-4xl">
          Six systems. <span className="neon-pink">One deck.</span>
        </h2>
        <p className="mt-4 max-w-xl text-ink-dim">
          Every NOVA//DRIVE ships fully loaded — no add-ons, no upsells. The whole
          arsenal boots the moment you power the cell.
        </p>
      </FadeUp>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <FadeUp key={f.title} delay={i * 0.06}>
            <article className="neon-panel group h-full overflow-hidden rounded-sm p-6 transition-transform duration-300 hover:-translate-y-1.5">
              <div className="flex items-start justify-between">
                <span
                  className={cn(
                    "grid h-12 w-12 place-items-center rounded-sm border bg-void/60",
                    ACCENT[f.accent],
                  )}
                >
                  <f.icon className="h-6 w-6" strokeWidth={1.6} />
                </span>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.25em] text-ink-faint">
                  [{f.tag}]
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-700 tracking-wide text-ink">
                {f.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-dim">{f.desc}</p>
              <div className="scan-divider mt-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </article>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
