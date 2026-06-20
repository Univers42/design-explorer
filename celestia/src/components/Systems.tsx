import { FadeUp } from "@/components/FadeUp"
import { SectionLabel } from "@/components/SectionLabel"
import { FEATURES } from "@/data"

export function Systems() {
  return (
    <section id="systems" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <FadeUp className="max-w-2xl">
          <SectionLabel index="02" title="ONBOARD SYSTEMS" />
          <h2 className="font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl lg:text-5xl">
            Every subsystem, fully{" "}
            <span className="text-hud glow-text-soft">instrumented</span>.
          </h2>
          <p className="mt-5 font-body text-base leading-relaxed text-ink-dim">
            Six core modules form the CELESTIA flight deck. Each runs as an
            independent service with its own health channel — patch one without
            grounding the rest.
          </p>
        </FadeUp>

        <div className="mt-14 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <FadeUp key={f.code} delay={(i % 3) * 0.08}>
              <article className="hud-panel scanlines group relative h-full p-7 transition-colors hover:bg-hud/[0.04]">
                <div className="mb-5 flex items-center justify-between">
                  <span className="grid size-11 place-items-center border border-hud/40 text-hud transition-all group-hover:border-hud group-hover:shadow-[0_0_18px_rgba(0,240,255,0.3)] chamfer">
                    <f.icon className="size-5" />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-ink-dim uppercase">
                    {f.code}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold tracking-wide text-ink uppercase transition-colors group-hover:text-hud">
                  {f.title}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-ink-dim">
                  {f.desc}
                </p>
                {/* hover status line */}
                <div className="mt-5 flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-hud/0 uppercase transition-colors group-hover:text-hud/80">
                  <span className="size-1.5 rounded-full bg-hud" /> STATUS: ONLINE
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
