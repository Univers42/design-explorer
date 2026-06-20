import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { FadeIn } from "./FadeIn"
import { PROJECTS } from "@/data"
import { cn } from "@/lib/utils"

export function Projects() {
  const [hover, setHover] = useState<string | null>(null)

  return (
    <section id="projects" className="relative bg-stage py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <FadeIn>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-ink-dim">
                <span className="h-px w-10 bg-line-strong" /> Projects
              </p>
              <h2 className="silver-text-soft mt-6 text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
                Selected work
              </h2>
            </div>
            <p className="max-w-xs font-light text-ink-dim">
              Hover a render to bring it forward — each shipped as an interactive
              preview, configurator or launch film.
            </p>
          </div>
        </FadeIn>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <FadeIn key={p.id} delay={i * 0.08}>
              <article
                onMouseEnter={() => setHover(p.id)}
                onMouseLeave={() => setHover(null)}
                className="group perspective-near relative overflow-hidden rounded-stage panel-edge"
              >
                {/* faux 3D render cover */}
                <div
                  className="relative aspect-[4/3] w-full preserve-3d transition-transform duration-500"
                  style={{
                    background: p.cover,
                    transform:
                      hover === p.id
                        ? "rotateX(6deg) rotateY(-6deg) scale(1.04)"
                        : "rotateX(0) rotateY(0) scale(1)",
                  }}
                >
                  {/* floating product silhouette */}
                  <div className="absolute inset-0 grid place-items-center">
                    <div
                      className={cn(
                        "h-28 w-28 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm transition-transform duration-500",
                        hover === p.id && "animate-float-y"
                      )}
                      style={{ transform: "translateZ(48px) rotate(8deg)" }}
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <span className="absolute right-4 top-4 rounded-full bg-black/40 px-3 py-1 text-xs uppercase tracking-wider text-ink backdrop-blur">
                    {p.year}
                  </span>
                </div>

                {/* meta */}
                <div className="flex items-start justify-between gap-4 bg-stage-2 p-6">
                  <div>
                    <h3 className="text-xl font-semibold text-ink">{p.name}</h3>
                    <p className="mt-1 text-xs uppercase tracking-wider text-ink-dim">
                      {p.kind}
                    </p>
                    <p className="mt-3 max-w-sm text-sm font-light leading-relaxed text-ink-dim">
                      {p.blurb}
                    </p>
                  </div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-ink transition-all duration-300 group-hover:border-silver-hi/60 group-hover:bg-panel">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
