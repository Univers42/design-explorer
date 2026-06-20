import { FadeUp } from "./FadeUp"
import { spaces } from "@/data"

export function Spaces() {
  return (
    <section id="spaces" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <FadeUp className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-xl">
          <span className="glass inline-flex rounded-full px-3.5 py-1 text-xs font-medium text-[var(--color-system-violet)]">
            Spatial workspaces
          </span>
          <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-5xl">
            Lay out a room around your mission
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[var(--color-ink-dim)]">
          Windows stay anchored in space between sessions, so your operations
          deck is exactly where you left it — every time you put the headset on.
        </p>
      </FadeUp>

      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {spaces.map((s, i) => (
          <FadeUp key={s.title} delay={i * 0.08}>
            <div className="glass-strong gaze glass-sheen relative h-full overflow-hidden rounded-[var(--radius-window)] p-7">
              {/* depth backdrop inside the panel */}
              <div
                className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full opacity-50 blur-2xl"
                style={{ background: "rgba(46,139,255,0.35)" }}
                aria-hidden
              />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-system-cyan)]">
                {s.tag}
              </span>
              <div className="mt-6 grid size-14 place-items-center rounded-2xl bg-[var(--color-glass)] text-[var(--color-ink)]">
                <s.icon className="size-7" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold text-[var(--color-ink)]">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-dim)]">
                {s.body}
              </p>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
