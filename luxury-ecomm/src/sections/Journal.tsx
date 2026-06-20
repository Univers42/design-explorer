import { ArrowUpRight } from "lucide-react"
import { stories } from "@/data"
import { useReveal } from "@/lib/useReveal"
import { cn } from "@/lib/utils"

export function Journal() {
  const ref = useReveal<HTMLElement>()

  return (
    <section id="journal" ref={ref} className="border-b border-rule">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="reveal mb-10 flex items-end justify-between border-b border-rule pb-6">
          <div>
            <p className="folio mb-3">№ 04 — The Journal</p>
            <h2 className="display text-[clamp(2.4rem,5.5vw,4.8rem)] font-black text-ink">
              Dispatches
            </h2>
          </div>
          <button className="ed-link hidden cursor-pointer font-mono text-[0.72rem] uppercase tracking-[0.2em] text-ink sm:inline-flex sm:items-center sm:gap-1">
            All stories <ArrowUpRight size={14} />
          </button>
        </div>

        {/* Asymmetric: first story is the lead, full-width; rest in 3-col */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-3">
          {stories.map((s, i) => {
            const lead = i === 0
            return (
              <article
                key={s.title}
                className={cn(
                  "group reveal flex flex-col",
                  lead ? "lg:col-span-3 lg:grid lg:grid-cols-3 lg:gap-8" : ""
                )}
              >
                <div
                  className={cn(
                    "relative w-full overflow-hidden",
                    lead ? "aspect-[16/9] lg:col-span-2" : "aspect-[4/3]"
                  )}
                  style={{
                    background:
                      i % 3 === 0
                        ? "linear-gradient(135deg,#1c1815,#3b2c26)"
                        : i % 3 === 1
                        ? "linear-gradient(135deg,#7a2a24,#c4302b)"
                        : "linear-gradient(135deg,#262019,#4a3a2c)",
                  }}
                >
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[6rem] font-black text-white/12">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="absolute left-3 top-3 font-mono text-[0.6rem] uppercase tracking-[0.25em] text-white/85">
                    {s.kicker}
                  </span>
                </div>

                <div
                  className={cn(
                    "flex flex-col border-t border-rule pt-4",
                    lead ? "lg:col-span-1 lg:justify-center lg:border-t-0 lg:pt-0" : ""
                  )}
                >
                  <h3
                    className={cn(
                      "font-display font-bold leading-tight text-ink transition-colors group-hover:text-accent",
                      lead ? "text-3xl lg:text-4xl" : "text-xl"
                    )}
                  >
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    {s.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-3 text-ink-faint">
                    <span className="eyebrow normal-case tracking-normal">{s.byline}</span>
                    <span className="h-3 w-px bg-rule-faint" />
                    <span className="eyebrow normal-case tracking-normal">{s.read}</span>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
