import { ArrowUpRight } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { projects } from "@/data"
import { cn } from "@/lib/utils"

export function Projects() {
  return (
    <section id="projects" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <FadeUp>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-5xl uppercase leading-[0.9] text-white sm:text-7xl">
              Selected
              <br />
              Projects
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-white/80">
              A handful of recent collaborations — fintech, lifestyle and
              culture brands shipped end to end.
            </p>
          </div>
        </FadeUp>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {projects.map((p, i) => (
            <FadeUp key={p.title} delay={i * 0.1}>
              <article
                className={cn(
                  "glass iridescent-rim fluid-transition group relative flex h-72 flex-col justify-end overflow-hidden rounded-3xl p-6 hover:-translate-y-2",
                  "bg-gradient-to-br",
                  p.hue
                )}
              >
                {/* glassy floating orb */}
                <div className="absolute -right-8 -top-8 size-32 rounded-full bg-white/30 blur-2xl transition-all duration-700 group-hover:scale-150" />
                <span className="relative text-[0.7rem] font-medium uppercase tracking-widest text-white/80">
                  {p.tag}
                </span>
                <h3 className="relative mt-2 font-display text-3xl uppercase tracking-wide text-white">
                  {p.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-white/85">
                  {p.blurb}
                </p>
                <span className="relative mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-white">
                  View case{" "}
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
