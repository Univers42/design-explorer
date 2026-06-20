import { features } from "@/data"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

const toneStyles: Record<string, string> = {
  moss: "bg-moss/15 text-leaf",
  sky: "bg-sky/25 text-sky-deep",
  earth: "bg-earth/15 text-earth",
}

export function Features() {
  return (
    <section id="platform" className="relative px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-leaf">
            One living platform
          </p>
          <h2 className="mt-3 font-serif text-4xl text-bark text-balance sm:text-5xl">
            Your whole farm, breathing on one screen
          </h2>
          <p className="mt-4 text-lg text-soil/85 text-pretty">
            Six senses woven into the land — soil, sky, water, and the creatures
            in between — so you can tend every acre by the season's own signals.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <Reveal key={f.title} delay={(i % 3) * 0.08}>
                <article
                  className={cn(
                    "card-organic group relative h-full overflow-hidden p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-leaf",
                    i % 2 === 1 && "md:rounded-[1.75rem_0.6rem_1.75rem_0.6rem]"
                  )}
                >
                  {/* organic corner glow */}
                  <div className="blob absolute -right-10 -top-10 size-28 bg-moss/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-50" />
                  <span
                    className={cn(
                      "relative grid size-13 place-items-center rounded-[1.1rem] transition-transform duration-500 group-hover:-rotate-6 [&_svg]:size-6",
                      toneStyles[f.tone]
                    )}
                  >
                    <Icon className="size-6" />
                  </span>
                  <h3 className="relative mt-5 font-serif text-xl font-semibold text-bark">
                    {f.title}
                  </h3>
                  <p className="relative mt-2.5 text-[15px] leading-relaxed text-soil/85">
                    {f.body}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
