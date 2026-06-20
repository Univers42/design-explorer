import { ArrowUpRight } from "lucide-react"
import { work } from "@/data"
import { FadeUp } from "./FadeUp"

export function Showcase() {
  return (
    <section id="about" className="relative overflow-hidden py-28">
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
        <FadeUp>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-sm tracking-[0.2em] text-aurora-magenta uppercase">
                Selected Work
              </p>
              <h2 className="max-w-2xl text-balance text-4xl leading-[1.05] sm:text-6xl">
                Spaces built for{" "}
                <span className="aurora-text">sharp focus.</span>
              </h2>
            </div>
            <a
              href="#reach"
              className="liquid-glass glass-pill inline-flex cursor-pointer items-center gap-2 px-6 py-3 text-sm text-foreground transition-transform hover:scale-[1.03]"
            >
              Start a project <ArrowUpRight className="size-4" />
            </a>
          </div>
        </FadeUp>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {work.map((w, i) => (
            <FadeUp key={w.name} delay={i * 0.06}>
              <article className="aurora-card group cursor-pointer">
                <div
                  className="relative h-60 overflow-hidden sm:h-72"
                  style={{ background: w.grad }}
                >
                  <div className="absolute inset-0 mix-blend-overlay opacity-60 [background:radial-gradient(120%_120%_at_20%_0%,rgba(255,255,255,0.5),transparent_55%)]" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-5xl text-white/90 drop-shadow-lg sm:text-6xl">
                      {w.name}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-6">
                  <div>
                    <p className="text-xs tracking-wide text-aurora-cyan uppercase">
                      {w.kind}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {w.blurb}
                    </p>
                  </div>
                  <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
