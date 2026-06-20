import { useEffect, useState } from "react"
import { ArrowDownRight, Play } from "lucide-react"
import { VideoReel } from "./VideoReel"
import { SplitText } from "./SplitText"
import { Marquee } from "./Marquee"
import { MARQUEE_WORDS } from "@/data"

const ROTATING = ["MOVES", "BREATHES", "SPEAKS", "REACTS"]

export function Hero() {
  const [mounted, setMounted] = useState(false)
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const t = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(t)
  }, [])

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return
    const id = setInterval(() => setIdx((i) => (i + 1) % ROTATING.length), 2200)
    return () => clearInterval(id)
  }, [])

  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden bg-ink">
      {/* boomerang reel behind the type */}
      <div className="absolute inset-0">
        <VideoReel />
        <div className="absolute inset-0 bg-ink/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent to-ink" />
      </div>

      {/* top status line */}
      <div
        className="absolute inset-x-0 top-20 z-10 flex items-center justify-between px-5 transition-opacity duration-700 md:px-10"
        style={{ opacity: mounted ? 1 : 0 }}
      >
        <span className="kicker text-paper/70">Creative visual studio</span>
        <span className="kicker hidden text-accent sm:block">EST. 2026 — IN MOTION</span>
      </div>

      {/* hero type stack */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-center px-5 pt-24 md:px-10">
        <h1 className="hero-line">
          <span className="block">
            <SplitText text="TYPE" immediate baseDelay={0.15} step={0.05} className="text-fill-kinetic" />
          </span>
          <span className="block text-outline">
            <SplitText text="THAT" immediate baseDelay={0.45} step={0.05} />
          </span>
          {/* rotating kinetic word */}
          <span className="relative block h-[0.92em] overflow-hidden">
            {ROTATING.map((w, i) => (
              <span
                key={w}
                aria-hidden={i !== idx}
                className="absolute left-0 top-0 text-accent transition-all duration-500"
                style={{
                  transform:
                    i === idx
                      ? "translateY(0) rotate(0deg)"
                      : i < idx || (idx === 0 && i === ROTATING.length - 1)
                      ? "translateY(-110%) rotate(-6deg)"
                      : "translateY(110%) rotate(6deg)",
                  opacity: i === idx ? 1 : 0,
                }}
              >
                {w}.
              </span>
            ))}
          </span>
        </h1>

        <div
          className="mt-8 max-w-xl transition-all duration-700"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "none" : "translateY(20px)",
          }}
        >
          <p className="font-body text-base text-paper/85 md:text-lg">
            We are <span className="text-accent">VISUAL</span> — a creative studio where the
            words do the moving. Kinetic identities, title sequences, and scroll-driven
            sites engineered around one unforgettable typographic moment.
          </p>
          <p className="mt-3 font-mono text-sm text-paper-dim">
            <span className="typed">we make letters perform_</span>
          </p>
        </div>

        <div
          className="mt-9 flex flex-wrap items-center gap-4 transition-all duration-700"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "none" : "translateY(20px)",
            transitionDelay: "120ms",
          }}
        >
          <button
            onClick={() => go("#work")}
            className="group inline-flex cursor-pointer items-center gap-2 border-2 border-paper bg-accent px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink transition-transform hover:-translate-y-0.5"
          >
            See the reel
            <ArrowDownRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </button>
          <button
            onClick={() => go("#contact")}
            className="inline-flex cursor-pointer items-center gap-2 border-2 border-line px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-paper transition-colors hover:border-paper"
          >
            <Play size={14} className="fill-accent text-accent" />
            Start a project
          </button>
        </div>
      </div>

      {/* bottom kinetic marquee */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-y border-line bg-ink/70 py-3 backdrop-blur-sm">
        <Marquee
          items={MARQUEE_WORDS}
          className="font-display text-sm font-bold uppercase tracking-[0.15em] text-paper/90"
        />
      </div>
    </section>
  )
}
