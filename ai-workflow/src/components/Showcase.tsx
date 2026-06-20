import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { Reveal, Parallax } from "@/components/motion"
import { SHOWCASES, type Showcase as ShowcaseT } from "@/data"

const ACCENT: Record<ShowcaseT["accent"], string> = {
  violet: "var(--violet)",
  cyan: "var(--cyan)",
  magenta: "var(--magenta)",
}

export function Showcase() {
  const [active, setActive] = useState(0)

  return (
    <section id="showcase" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-lime">
              In production
            </span>
            <h2 className="font-display mt-4 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
              Real workflows, <span className="text-gradient-static">really moving</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Tap a use case to see the numbers teams are hitting with Flowmotion
            on day one.
          </p>
        </Reveal>

        {/* Tabs */}
        <div className="mt-10 flex flex-wrap gap-2">
          {SHOWCASES.map((s, i) => (
            <button
              key={s.tag}
              onClick={() => setActive(i)}
              className="relative cursor-pointer rounded-full border border-white/10 px-5 py-2 text-sm font-medium transition-colors"
              style={
                active === i
                  ? { background: ACCENT[s.accent], color: "#07060d", borderColor: "transparent" }
                  : undefined
              }
            >
              <span className={active === i ? "" : "text-muted-foreground"}>{s.tag}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Active highlight panel */}
          <Reveal>
            <div
              key={active}
              className="grad-border relative h-full overflow-hidden rounded-3xl bg-card/70 p-8"
              style={{ animation: "float 8s ease-in-out infinite" }}
            >
              <div
                className="absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-40 blur-3xl"
                style={{ background: ACCENT[SHOWCASES[active].accent] }}
                aria-hidden
              />
              <span
                className="inline-block rounded-full px-3 py-1 text-xs font-semibold"
                style={{
                  background: `${ACCENT[SHOWCASES[active].accent]}22`,
                  color: ACCENT[SHOWCASES[active].accent],
                }}
              >
                {SHOWCASES[active].tag}
              </span>
              <h3 className="font-display mt-5 text-3xl font-bold">
                {SHOWCASES[active].title}
              </h3>
              <p className="mt-3 max-w-md text-sm text-muted-foreground">
                {SHOWCASES[active].body}
              </p>
              <div className="mt-8 flex items-end gap-3">
                <span
                  className="font-display text-6xl font-bold tracking-tight"
                  style={{ color: ACCENT[SHOWCASES[active].accent] }}
                >
                  {SHOWCASES[active].metric}
                </span>
                <span className="mb-2 text-sm text-muted-foreground">
                  {SHOWCASES[active].metricLabel}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Parallax stack of all cards */}
          <div className="grid gap-4">
            {SHOWCASES.map((s, i) => (
              <Parallax key={s.tag} speed={0.05 * (i + 1)}>
                <button
                  onClick={() => setActive(i)}
                  className="lift group flex w-full cursor-pointer items-center justify-between rounded-3xl border border-white/10 bg-card/50 p-6 text-left transition-colors hover:bg-white/[0.04]"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className="grid size-12 shrink-0 place-items-center rounded-2xl font-display text-lg font-bold"
                      style={{ background: `${ACCENT[s.accent]}1f`, color: ACCENT[s.accent] }}
                    >
                      {s.metric}
                    </span>
                    <div>
                      <p className="font-medium">{s.title}</p>
                      <p className="text-xs text-muted-foreground">{s.metricLabel}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="size-5 text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan" />
                </button>
              </Parallax>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
