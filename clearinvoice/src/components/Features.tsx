import { FEATURES } from "@/data"
import { Reveal } from "./Reveal"

export function Features() {
  return (
    <section
      id="features"
      className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-36"
    >
      <Reveal>
        <div className="flex items-center gap-3 text-ink/60">
          <span className="h-px w-10 bg-ink/30" />
          <span className="overline">Everything, nothing more</span>
        </div>
        <h2 className="type-giant type-section mt-6 max-w-[14ch] text-ink">
          Less app.{" "}
          <span className="text-stroke">More paid.</span>
        </h2>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-px border-[1.5px] border-ink bg-ink md:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => {
          const Icon = f.icon
          return (
            <Reveal key={f.title} delay={(i % 3) * 0.08}>
              <article className="group relative flex h-full flex-col bg-paper p-8 transition-colors duration-300 hover:bg-ink sm:p-10">
                <div className="flex items-start justify-between">
                  <Icon className="size-7 text-ink transition-colors duration-300 group-hover:text-vermillion" />
                  <span className="type-giant text-2xl text-ink/15 transition-colors duration-300 group-hover:text-paper/20">
                    {f.no}
                  </span>
                </div>
                <h3
                  className="mt-10 text-2xl font-extrabold tracking-mega text-ink transition-colors duration-300 group-hover:text-paper"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {f.title}
                </h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-muted-foreground transition-colors duration-300 group-hover:text-paper/70">
                  {f.body}
                </p>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
