import { ArrowUpRight } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { PROJECTS } from "@/data"
import { cn } from "@/lib/utils"

// Full literal class strings per accent so Tailwind's scanner always emits them
// (runtime-interpolated class names like `group-hover:${x}` are NOT detected).
const ACCENT: Record<
  string,
  {
    card: string
    glowBlob: string
    tag: string
    arrow: string
    title: string
  }
> = {
  cyan: {
    card: "hover:border-cyan/60",
    glowBlob: "bg-cyan/15",
    tag: "text-cyan bg-cyan/10 border-cyan/60",
    arrow: "group-hover:text-cyan",
    title: "group-hover:text-cyan group-hover:glow-cyan",
  },
  magenta: {
    card: "hover:border-magenta/60",
    glowBlob: "bg-magenta/15",
    tag: "text-magenta bg-magenta/10 border-magenta/60",
    arrow: "group-hover:text-magenta",
    title: "group-hover:text-magenta group-hover:glow-magenta",
  },
  lime: {
    card: "hover:border-lime/60",
    glowBlob: "bg-lime/15",
    tag: "text-lime bg-lime/10 border-lime/60",
    arrow: "group-hover:text-lime",
    title: "group-hover:text-lime group-hover:glow-lime",
  },
  violet: {
    card: "hover:border-violet/60",
    glowBlob: "bg-violet/15",
    tag: "text-violet bg-violet/10 border-violet/60",
    arrow: "group-hover:text-violet",
    title: "group-hover:text-violet",
  },
}

export function Work() {
  return (
    <section id="work" className="relative px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <FadeUp>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] tracking-[0.22em] text-magenta glow-magenta">
                // SELECTED_OUTPUT
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
                THE WORK<span className="animate-blink text-cyan">_</span>
              </h2>
            </div>
            <p className="max-w-sm font-mono text-[13px] leading-relaxed text-ink-dim">
              Four signals from the archive. Systems, products, and campaigns
              built to move.
            </p>
          </div>
        </FadeUp>

        <div className="mt-12 grid gap-4 md:grid-cols-2 md:gap-5">
          {PROJECTS.map((p, i) => {
            const a = ACCENT[p.accent]
            return (
              <FadeUp key={p.title} delay={i * 0.07}>
                <article
                  className={cn(
                    "hud scanlines group relative h-full overflow-hidden border border-line bg-panel p-6 chamfer transition-all duration-300 md:p-8",
                    a.card,
                  )}
                >
                  <div
                    className={cn(
                      "pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-70",
                      a.glowBlob,
                    )}
                  />
                  <div className="relative flex items-start justify-between">
                    <span
                      className={cn(
                        "border px-2 py-1 font-mono text-[10px] tracking-[0.2em]",
                        a.tag,
                      )}
                    >
                      {p.tag}
                    </span>
                    <ArrowUpRight
                      className={cn(
                        "h-5 w-5 text-ink-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                        a.arrow,
                      )}
                    />
                  </div>

                  <h3
                    className={cn(
                      "relative mt-6 font-display text-3xl font-extrabold tracking-tight text-ink transition-all sm:text-4xl",
                      a.title,
                    )}
                  >
                    {p.title}
                  </h3>
                  <p className="relative mt-3 max-w-md font-mono text-[13px] leading-[1.6] text-ink-dim">
                    {p.desc}
                  </p>

                  <div className="relative mt-6 flex flex-wrap gap-2">
                    {p.meta.map((m) => (
                      <span
                        key={m}
                        className="border border-line px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-ink-faint"
                      >
                        {m}
                      </span>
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
