import { FadeUp } from "./FadeUp"
import { features } from "@/data"

export function Features() {
  return (
    <section id="platform" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <FadeUp className="mx-auto max-w-2xl text-center">
        <span className="glass inline-flex rounded-full px-3.5 py-1 text-xs font-medium text-[var(--color-system-cyan)]">
          The platform
        </span>
        <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-5xl">
          Mission control, rendered in depth
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-dim)]">
          Every capability is a floating glass surface you can pull close, push
          back and arrange around you — the interface gets out of the way.
        </p>
      </FadeUp>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <FadeUp key={f.title} delay={i * 0.06}>
            <div className="glass gaze glass-sheen group h-full rounded-[var(--radius-window)] p-6">
              <span
                className="grid size-12 place-items-center rounded-2xl"
                style={{
                  background: `${f.accent}22`,
                  boxShadow: `inset 0 0 0 1px ${f.accent}40`,
                }}
              >
                <f.icon className="size-6" style={{ color: f.accent }} />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-[var(--color-ink)]">
                {f.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-ink-dim)]">
                {f.body}
              </p>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
