import { useEffect, useRef, useState } from "react"
import { STEPS } from "@/data"
import { SectionHeading } from "./SectionHeading"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

/** Auto-advancing stepper that also responds to hover/click (interactive). */
export function HowItWorks() {
  const [active, setActive] = useState(0)
  const paused = useRef(false)

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return
    const id = window.setInterval(() => {
      if (!paused.current) setActive((a) => (a + 1) % STEPS.length)
    }, 3200)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section
      id="how"
      className="relative scroll-mt-24 border-y border-line bg-white/50 py-24 backdrop-blur-sm"
    >
      <div className="mx-auto max-w-[1110px] px-6">
        <SectionHeading
          eyebrow="How it works"
          title="From ICP to closed,"
          accent="in four moves."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          {/* step list */}
          <div
            className="flex flex-col gap-3"
            onPointerEnter={() => (paused.current = true)}
            onPointerLeave={() => (paused.current = false)}
          >
            {STEPS.map((s, i) => {
              const on = i === active
              return (
                <Reveal delay={i * 70} key={s.n}>
                  <button
                    onClick={() => setActive(i)}
                    onPointerEnter={() => setActive(i)}
                    className={cn(
                      "group flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-150 active:scale-[0.99]",
                      on
                        ? "border-accent/40 bg-white shadow-[0_10px_30px_rgba(54,140,251,0.12)]"
                        : "border-line bg-white/60 hover:border-line-strong hover:bg-white"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-all duration-150",
                        on
                          ? "bg-gradient-to-br from-accent to-[var(--color-glow)] text-white"
                          : "bg-bg text-muted group-hover:text-ink"
                      )}
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {s.n}
                    </span>
                    <div>
                      <h3
                        className="text-base text-ink"
                        style={{ fontFamily: "var(--font-sans)", fontWeight: 600 }}
                      >
                        {s.title}
                      </h3>
                      <p
                        className={cn(
                          "mt-1 grid text-sm text-ink-soft/80 transition-all duration-200",
                          on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 lg:opacity-60 lg:grid-rows-[1fr]"
                        )}
                        style={{ fontFamily: "var(--font-sans)" }}
                      >
                        <span className="overflow-hidden">{s.body}</span>
                      </p>
                      {/* progress bar fills while active */}
                      {on && (
                        <span className="mt-3 block h-1 w-full overflow-hidden rounded-full bg-line">
                          <span
                            key={active}
                            className="block h-full rounded-full bg-gradient-to-r from-accent to-[var(--color-glow)]"
                            style={{ animation: "grow 3.2s linear forwards" }}
                          />
                        </span>
                      )}
                    </div>
                  </button>
                </Reveal>
              )
            })}
          </div>

          {/* visual panel */}
          <Reveal delay={120}>
            <div className="tactile relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-[#eef4fe] to-[#f7f8ee] p-1 shadow-[0_24px_70px_rgba(16,24,32,0.12)]">
              <div className="flex h-full flex-col rounded-[20px] bg-white/85 p-5 backdrop-blur">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-error)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-warning)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-success)]" />
                  <span className="ml-2 text-xs text-muted">step {STEPS[active].n}</span>
                </div>
                <div
                  key={active}
                  className="pop-in mt-5 flex flex-1 flex-col justify-center"
                >
                  <span className="text-5xl text-ink/15" style={{ fontFamily: "var(--font-serif)" }}>
                    {STEPS[active].n}
                  </span>
                  <h4
                    className="mt-2 text-2xl text-ink"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {STEPS[active].title}
                  </h4>
                  <p className="mt-3 max-w-sm text-sm text-ink-soft/80" style={{ fontFamily: "var(--font-sans)" }}>
                    {STEPS[active].body}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  {STEPS.map((_, i) => (
                    <button
                      key={i}
                      aria-label={`Step ${i + 1}`}
                      onClick={() => setActive(i)}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-200",
                        i === active ? "w-8 bg-accent" : "w-1.5 bg-line-strong hover:bg-muted"
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <style>{`@keyframes grow { from { width: 0% } to { width: 100% } }`}</style>
    </section>
  )
}
