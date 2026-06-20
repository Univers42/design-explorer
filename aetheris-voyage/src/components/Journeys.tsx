import { ArrowUpRight } from "lucide-react"
import { JOURNEYS } from "@/data"
import { Reveal } from "./Reveal"

export function Journeys() {
  const go = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="journeys" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-14 max-w-2xl">
          <span className="date-stamp text-xs uppercase tracking-[0.2em]">
            ◖ Contact sheet ◗
          </span>
          <h2 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-6xl">
            Four rolls, four{" "}
            <span className="italic text-rust">undeveloped worlds.</span>
          </h2>
          <p className="mt-4 max-w-xl text-ink-soft">
            Each journey starts as a feeling and ends as a printed edition.
            Pick a frame — or tell us yours and we'll expose a route around it.
          </p>
        </Reveal>

        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:gap-y-20">
          {JOURNEYS.map((j, i) => {
            const Icon = j.icon
            return (
              <Reveal
                key={j.id}
                delay={(i % 2) * 0.12}
                className={i % 2 === 1 ? "sm:mt-16" : ""}
              >
                <article
                  className="polaroid film-look group transition-transform duration-500"
                  style={{ ["--tilt" as string]: j.tilt, transform: `rotate(${j.tilt})` }}
                >
                  {/* the "photograph" */}
                  <div
                    className="light-leak relative aspect-[4/5] overflow-hidden"
                    style={{ background: j.grad }}
                  >
                    <div className="absolute inset-0 grid place-items-center">
                      <Icon
                        className="size-20 text-cream/40 transition-transform duration-700 group-hover:scale-110"
                        strokeWidth={1}
                      />
                    </div>
                    <span className="date-stamp absolute bottom-3 right-3 text-[11px]">
                      {j.roll}
                    </span>
                    {/* faint grid like a viewfinder */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-30"
                      style={{
                        backgroundImage:
                          "linear-gradient(rgba(243,228,196,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(243,228,196,0.5) 1px,transparent 1px)",
                        backgroundSize: "33.33% 33.33%",
                      }}
                    />
                  </div>

                  {/* hand-written caption strip */}
                  <div className="px-1 pt-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-2xl leading-tight text-ink">
                        {j.title}
                      </h3>
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-teal">
                        {j.days}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-rust">
                      {j.place}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                      {j.blurb}
                    </p>
                    <button
                      onClick={go}
                      className="mt-4 inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:text-rust"
                    >
                      Reserve this roll
                      <ArrowUpRight className="size-3.5" />
                    </button>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
