import { useEffect, useRef, useState } from "react"
import { ArrowRight, Sparkles } from "lucide-react"
import { HlsVideoBg } from "./HlsVideoBg"
import { TapButton } from "./TapButton"
import { HLS_SRC } from "@/data"

/** Count-up number that animates when it first appears. */
function CountUp({ to, suffix = "", duration = 1100 }: { to: number; suffix?: string; duration?: number }) {
  const [n, setN] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return
        io.disconnect()
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        if (reduce) {
          setN(to)
          return
        }
        const start = performance.now()
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - p, 3)
          setN(Math.round(to * eased))
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [to, duration])
  return (
    <span ref={ref}>
      {n.toLocaleString()}
      {suffix}
    </span>
  )
}

export function Hero() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  // pointer-follow tilt on the live card (gesture-responsive micro-interaction)
  const onMove = (e: React.PointerEvent) => {
    const el = wrapRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    setTilt({ x: px * 8, y: -py * 8 })
  }

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      <HlsVideoBg src={HLS_SRC} />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1110px] flex-col items-center justify-center px-6 pt-28 pb-16 text-center">
        {/* live pill */}
        <div className="rise mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3.5 py-1.5 text-sm text-ink-soft shadow-sm backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="pulse-dot absolute inline-flex h-2 w-2 rounded-full bg-[var(--color-success)]" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-success)]" />
          </span>
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: 500 }}>
            EcoVolta V2 · agents live & booking meetings now
          </span>
        </div>

        {/* headline */}
        <h1
          className="rise max-w-[722px] text-[48px] leading-[1.08] text-ink/90 md:text-[70px] md:leading-[1.04]"
          style={{ fontFamily: "var(--font-serif)", animationDelay: "60ms" }}
        >
          An AI that does your outbound while you{" "}
          <em className="grad-text not-italic" style={{ fontStyle: "italic" }}>
            close deals.
          </em>
        </h1>

        {/* subheadline */}
        <p
          className="rise mt-6 max-w-[510px] text-[18px] leading-relaxed md:mt-8 md:text-[20px]"
          style={{
            fontFamily: "var(--font-sans)",
            letterSpacing: "-0.4px",
            animationDelay: "120ms",
          }}
        >
          <span className="grad-text-soft">
            AI sales agent that finds leads, personalizes outreach, follows up,
            and books meetings — automatically.
          </span>
        </p>

        {/* CTAs */}
        <div
          className="rise mt-8 flex flex-col items-center gap-3 sm:flex-row md:mt-12"
          style={{ animationDelay: "180ms" }}
        >
          <TapButton
            onClick={() =>
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
            }
            className="btn-dark group flex h-[52px] w-[176px] items-center justify-center gap-2 rounded-xl text-[16px]"
            style={{ fontFamily: "var(--font-ui)", fontWeight: 500 }}
          >
            Get started
            <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-1" />
          </TapButton>
          <TapButton
            onClick={() =>
              document.querySelector("#how")?.scrollIntoView({ behavior: "smooth" })
            }
            className="btn-light group flex h-[52px] items-center justify-center gap-2 rounded-xl px-5 text-[16px]"
            style={{ fontFamily: "var(--font-ui)", fontWeight: 500 }}
          >
            <Sparkles className="size-4 text-accent transition-transform duration-150 group-hover:rotate-12 group-hover:scale-110" />
            Watch it work
          </TapButton>
        </div>

        {/* live "agent at work" card — pointer-tilt + typing dots + count-up */}
        <div
          ref={wrapRef}
          onPointerMove={onMove}
          onPointerLeave={() => setTilt({ x: 0, y: 0 })}
          className="rise mt-14 w-full max-w-[560px] [perspective:1200px]"
          style={{ animationDelay: "260ms" }}
        >
          <div
            className="tactile rounded-2xl border border-line bg-white/85 p-4 text-left shadow-[0_20px_60px_rgba(16,24,32,0.12)] backdrop-blur-xl"
            style={{
              transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
              transition: "transform 120ms ease-out",
            }}
          >
            <div className="flex items-center justify-between border-b border-line pb-3">
              <div className="flex items-center gap-2 text-sm text-ink-soft">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-[var(--color-glow)] text-xs font-bold text-white">
                  C
                </span>
                <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600 }}>
                  closer agent
                </span>
              </div>
              <span className="flex items-center gap-1.5 rounded-full bg-[rgba(34,197,94,0.12)] px-2 py-0.5 text-xs font-medium text-[var(--color-success)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-success)]" />
                drafting
              </span>
            </div>

            <div className="space-y-2 py-3">
              <p className="text-sm text-ink-soft" style={{ fontFamily: "var(--font-sans)" }}>
                Hi Dana — saw EcoVolta just shipped V2. Teams like yours cut ramp
                time by ~40%. Worth 15 min Thursday?
              </p>
              <div className="flex items-center gap-1.5 pl-0.5">
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-muted" style={{ animationDelay: "0ms" }} />
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-muted" style={{ animationDelay: "150ms" }} />
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-muted" style={{ animationDelay: "300ms" }} />
                <span className="ml-1 text-xs text-muted">personalizing follow-up…</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 border-t border-line pt-3 text-center">
              {[
                { v: 1284, s: "", l: "leads found" },
                { v: 92, s: "%", l: "reply rate" },
                { v: 38, s: "", l: "meetings booked" },
              ].map((m) => (
                <div key={m.l}>
                  <div className="text-lg font-bold text-ink" style={{ fontFamily: "var(--font-sans)" }}>
                    <CountUp to={m.v} suffix={m.s} />
                  </div>
                  <div className="text-[11px] text-muted">{m.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* scroll hint */}
        <a
          href="#product"
          onClick={(e) => {
            e.preventDefault()
            document.querySelector("#product")?.scrollIntoView({ behavior: "smooth" })
          }}
          className="mt-12 inline-flex flex-col items-center gap-1 text-xs text-muted transition-colors hover:text-ink"
        >
          scroll to explore
          <span className="flex h-7 w-4 items-start justify-center rounded-full border border-line-strong p-1">
            <span className="h-1.5 w-1 animate-bounce rounded-full bg-muted" />
          </span>
        </a>
      </div>
    </section>
  )
}
