import { ArrowUpRight } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { work } from "@/data"

export function Work() {
  return (
    <section id="work" className="scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <FadeUp className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gradient-brand">
              Selected work
            </p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
              Designs that move the metrics
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white"
          >
            Start your project
            <ArrowUpRight className="size-4" />
          </a>
        </FadeUp>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {work.map((w, i) => (
            <FadeUp key={w.title} delay={i * 0.07}>
              <article className="group relative overflow-hidden rounded-3xl border border-white/10">
                {/* Gradient visual */}
                <div
                  className="relative aspect-[16/10] w-full overflow-hidden"
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${w.from}, ${w.to})`,
                  }}
                >
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-40 mix-blend-overlay [background:radial-gradient(120%_80%_at_20%_10%,white,transparent_55%)]"
                  />
                  <div
                    aria-hidden
                    className="absolute -bottom-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-white/20 blur-3xl transition-transform duration-700 group-hover:scale-125"
                  />
                  <span className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-black/30 text-white backdrop-blur transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="size-5" />
                  </span>
                </div>

                <div className="bg-card/80 p-6 backdrop-blur">
                  <p className="text-xs font-medium uppercase tracking-wider text-white/45">
                    {w.category}
                  </p>
                  <h3 className="mt-1.5 text-2xl font-semibold">{w.title}</h3>
                  <p className="mt-2 text-[15px] text-white/60">{w.blurb}</p>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
