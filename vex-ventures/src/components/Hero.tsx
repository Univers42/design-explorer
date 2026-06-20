import { useEffect, useState } from "react"
import { ArrowDownRight } from "lucide-react"
import { RawVideoBg } from "./RawVideoBg"

const LINES = ["Shaping tomorrow", "with vision & action."]
const CHAR_DELAY = 30 // ms (per spec)
const START_DELAY = 200 // ms (per spec)

function scrollTo(href: string) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
}

export function Hero() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 10)
    return () => clearTimeout(t)
  }, [])

  return (
    <section id="top" className="relative flex min-h-svh flex-col overflow-hidden">
      <RawVideoBg />

      {/* torn-tape decorations over the raw video — anti-polish marks */}
      <span className="tape rot-3 left-[8%] top-[22%] hidden lg:block" aria-hidden />
      <span className="tape rot-4 right-[12%] top-[30%] hidden lg:block" aria-hidden />

      {/* content pinned to the bottom of the viewport (per spec) */}
      <div className="relative z-10 flex flex-1 flex-col justify-end px-6 pb-12 md:px-12 lg:grid lg:grid-cols-2 lg:items-end lg:px-16 lg:pb-16">
        {/* LEFT — main content */}
        <div className="max-w-2xl pt-28 lg:pt-0">
          {/* kicker label, like a marker tag */}
          <div
            className="mb-5 inline-flex items-center gap-2 rounded-lg border-2 border-paper/40 bg-marker/50 px-3 py-1 backdrop-blur-sm transition-all duration-700"
            style={{ opacity: mounted ? 1 : 0, transitionDelay: "120ms" }}
          >
            <span className="size-2 animate-pulse rounded-full bg-redink" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper">
              Bold ventures studio
            </span>
          </div>

          {/* char-by-char heading (spec timing) */}
          <h1
            className="font-hand mb-4 text-4xl font-bold text-paper md:text-5xl lg:text-6xl xl:text-7xl"
            style={{ letterSpacing: "-0.04em", lineHeight: 1.02 }}
            aria-label={LINES.join(" ")}
          >
            {LINES.map((line, lineIndex) => (
              <span key={lineIndex} className="block">
                {Array.from(line).map((ch, charIndex) => {
                  const delay =
                    START_DELAY +
                    lineIndex * line.length * CHAR_DELAY +
                    charIndex * CHAR_DELAY
                  return (
                    <span
                      key={charIndex}
                      aria-hidden
                      className="inline-block will-change-transform"
                      style={{
                        opacity: mounted ? 1 : 0,
                        transform: mounted ? "translateX(0)" : "translateX(-18px)",
                        transition: "opacity 500ms ease, transform 500ms ease",
                        transitionDelay: `${delay}ms`,
                      }}
                    >
                      {ch === " " ? " " : ch}
                    </span>
                  )
                })}
              </span>
            ))}
          </h1>

          {/* subheading fade-in (spec: 800ms / 1000ms) */}
          <p
            className="mb-6 max-w-xl text-base text-paper/85 md:text-lg"
            style={{
              opacity: mounted ? 1 : 0,
              transition: "opacity 1000ms ease",
              transitionDelay: "800ms",
            }}
          >
            We back visionaries and craft ventures that define what comes next —
            unpolished, in the open, founder to founder.
          </p>

          {/* buttons fade-in (spec: 1200ms / 1000ms) */}
          <div
            className="flex flex-wrap gap-4"
            style={{
              opacity: mounted ? 1 : 0,
              transition: "opacity 1000ms ease",
              transitionDelay: "1200ms",
            }}
          >
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                scrollTo("#contact")
              }}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-paper bg-paper px-8 py-3 font-mono text-sm font-bold text-marker transition-transform hover:-translate-y-1"
            >
              Start a Chat
              <ArrowDownRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#story"
              onClick={(e) => {
                e.preventDefault()
                scrollTo("#story")
              }}
              className="liquid-glass cursor-pointer rounded-lg px-8 py-3 font-mono text-sm font-bold text-paper transition-colors hover:bg-paper hover:text-marker"
            >
              Explore Now
            </a>
          </div>
        </div>

        {/* RIGHT — taped tag card (spec right column) */}
        <div className="mt-10 flex items-end justify-start lg:mt-0 lg:justify-end">
          <div
            className="relative rot-2"
            style={{
              opacity: mounted ? 1 : 0,
              transition: "opacity 1000ms ease",
              transitionDelay: "1400ms",
            }}
          >
            <span className="tape rot-3 -left-3 -top-3" aria-hidden />
            <div className="ink-box bg-paper px-6 py-4 shadow-kraft">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-kraft-deep">
                what we do
              </p>
              <p className="font-hand mt-1 text-lg font-bold text-marker md:text-xl lg:text-2xl">
                Investing. Building. Advisory.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
