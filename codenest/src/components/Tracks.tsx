import { ArrowUpRight, Clock, BookOpen } from "lucide-react"
import { TRACKS } from "@/data"
import { FadeUp } from "@/components/FadeUp"

export function Tracks() {
  const go = () =>
    document.querySelector("#pricing")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="tracks" className="px-3 py-20 sm:px-5 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <FadeUp>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="nb-tag nb-rot-2">Learning tracks</span>
              <h2 className="mt-5 font-display text-4xl font-black uppercase tracking-tight sm:text-5xl">
                Pick a path.
                <br />
                Ship something real.
              </h2>
            </div>
            <p className="max-w-xs font-mono text-sm text-ink/70">
              Each track is a sequence of guided projects — no tutorial hell,
              just things you actually build.
            </p>
          </div>
        </FadeUp>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {TRACKS.map((t, i) => (
            <FadeUp key={t.title} delay={i * 0.08}>
              <button
                onClick={go}
                className="nb-card nb-press group block h-full w-full cursor-pointer bg-paper p-6 text-left"
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`grid size-12 place-items-center border-[3px] border-ink ${t.color} font-display text-lg font-black`}
                  >
                    {t.tag}
                  </span>
                  <span className="grid size-10 place-items-center border-[3px] border-ink bg-ink text-paper transition-transform group-hover:rotate-12">
                    <ArrowUpRight className="size-5" strokeWidth={2.6} />
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-black uppercase leading-tight tracking-tight">
                  {t.title}
                </h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  {t.stack.map((s) => (
                    <span
                      key={s}
                      className="border-[2px] border-ink bg-canvas px-2 py-0.5 font-mono text-[0.7rem] font-bold uppercase"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-4 border-t-[3px] border-ink pt-4 font-mono text-xs font-bold uppercase">
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="size-4" /> {t.lessons} lessons
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="size-4" /> {t.hours}h
                  </span>
                  <span className="ml-auto border-[2px] border-ink bg-yellow px-2 py-0.5">
                    {t.level}
                  </span>
                </div>
              </button>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
