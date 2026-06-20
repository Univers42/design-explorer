import { ArrowUpRight } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { projects } from "@/data"

export function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12">
      <FadeUp className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-aurora-cyan">
            Selected work
          </span>
          <h2 className="mt-4 text-4xl font-medium leading-[1.05] text-ink sm:text-5xl">
            Work that bends the category curve.
          </h2>
        </div>
        <a
          href="#connect"
          onClick={(e) => {
            e.preventDefault()
            document.querySelector("#connect")?.scrollIntoView({ behavior: "smooth" })
          }}
          className="group inline-flex items-center gap-2 text-sm font-medium text-ink-dim transition-colors hover:text-ink"
        >
          Start yours
          <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-rotate-45" />
        </a>
      </FadeUp>

      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <FadeUp key={p.name} delay={i * 0.07}>
            <article className="group relative overflow-hidden rounded-aurora glass p-7">
              {/* per-card aurora wash */}
              <div
                aria-hidden
                className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full opacity-50 blur-3xl transition-all duration-700 group-hover:opacity-80"
                style={{
                  background: `radial-gradient(circle, ${p.palette[0]}, transparent 65%)`,
                  mixBlendMode: "screen",
                }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full opacity-40 blur-3xl transition-all duration-700 group-hover:opacity-70"
                style={{
                  background: `radial-gradient(circle, ${p.palette[1]}, transparent 65%)`,
                  mixBlendMode: "screen",
                }}
              />

              <div className="relative flex h-full flex-col">
                <div className="flex items-start justify-between">
                  <span className="rounded-full bg-white/5 px-3 py-1 text-[12px] uppercase tracking-wider text-ink-dim ring-1 ring-white/10">
                    {p.tag}
                  </span>
                  <ArrowUpRight className="size-5 text-ink-faint transition-transform duration-500 group-hover:-rotate-45 group-hover:text-ink" />
                </div>

                <h3 className="mt-10 text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                  {p.name}
                </h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-dim">
                  {p.blurb}
                </p>

                <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-5">
                  <span className="text-aurora text-lg font-semibold">{p.metric}</span>
                  <span className="text-[13px] text-ink-faint">verified outcome</span>
                </div>
              </div>
            </article>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
