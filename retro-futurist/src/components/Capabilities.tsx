import { FadeUp } from "@/components/FadeUp"
import { capabilities } from "@/data"

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative scroll-mt-24 overflow-hidden px-5 py-24 sm:px-8"
    >
      <div className="rf-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-6xl">
        <FadeUp>
          <p className="font-mono text-sm uppercase tracking-[0.2em] neon-cyan">
            // capabilities
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium tracking-tight md:text-5xl">
            A full-stack studio for the
            <span className="text-gradient"> retro-future</span>
          </h2>
        </FadeUp>

        <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <FadeUp key={c.index} delay={(i % 3) * 0.08}>
              <div className="group h-full bg-card p-7 transition-colors hover:bg-secondary">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-foreground/40">
                    {c.index}
                  </span>
                  <span className="text-magenta/70 transition-transform duration-500 group-hover:rotate-90">
                    ✳︎
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-medium">
                  {c.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/60">
                  {c.desc}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
