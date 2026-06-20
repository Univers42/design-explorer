import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { ArrowRight, Crosshair, Signal, Satellite } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TELEMETRY } from "@/data"

/* Live-ish clock for the HUD chrome */
function useClock() {
  const [t, setT] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setT(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return t
}

function pad(n: number) {
  return n.toString().padStart(2, "0")
}

export function Hero() {
  const t = useClock()
  const utc = `${pad(t.getUTCHours())}:${pad(t.getUTCMinutes())}:${pad(
    t.getUTCSeconds()
  )} UTC`

  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="top"
      className="scanlines relative isolate flex min-h-screen items-center overflow-hidden pt-16"
    >
      {/* ---- animated deep-space field (video fallback per spec) ---- */}
      <StarField />

      {/* radar reticle backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center opacity-50">
        <div className="relative aspect-square w-[140vw] max-w-[1100px]">
          {/* concentric rings */}
          {[1, 0.74, 0.5, 0.28].map((s, i) => (
            <div
              key={i}
              className="absolute inset-0 m-auto rounded-full border border-hud/15"
              style={{ width: `${s * 100}%`, height: `${s * 100}%` }}
            />
          ))}
          {/* crosshair lines */}
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-hud/10" />
          <div className="absolute top-1/2 left-0 w-full h-px -translate-y-1/2 bg-hud/10" />
          {/* rotating sweep */}
          <div
            className="absolute inset-0 m-auto aspect-square w-full anim-sweep"
            style={{
              background:
                "conic-gradient(from 0deg, rgba(0,240,255,0.28), transparent 38%)",
              borderRadius: "9999px",
              maskImage: "radial-gradient(circle, black 0%, black 50%, transparent 50%)",
              WebkitMaskImage:
                "radial-gradient(circle, black 0%, black 50%, transparent 50%)",
            }}
          />
        </div>
      </div>

      {/* vertical scan line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-24 bg-gradient-to-b from-hud/20 to-transparent anim-scan" />

      {/* ---- HUD chrome: top status bar ---- */}
      <div className="pointer-events-none absolute inset-x-0 top-16 z-10 hidden px-6 sm:block lg:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between font-mono text-[10px] tracking-[0.25em] text-ink-dim uppercase">
          <span className="flex items-center gap-2">
            <Signal className="size-3 text-hud" />
            LINK://STABLE
          </span>
          <span className="text-hud glow-text-soft">{utc}</span>
          <span className="flex items-center gap-2">
            LAT 28.5729 / LON -80.6490
            <span className="size-1.5 rounded-full bg-amber anim-blink" />
          </span>
        </div>
      </div>

      {/* corner brackets framing the viewport */}
      <Corner className="left-4 top-20" pos="tl" />
      <Corner className="right-4 top-20" pos="tr" />
      <Corner className="left-4 bottom-6" pos="bl" />
      <Corner className="right-4 bottom-6" pos="br" />

      {/* ---- main content ---- */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hud-panel hud-bracket chamfer mb-7 inline-flex items-center gap-3 px-4 py-2"
          >
            <span className="size-2 rounded-full bg-hud anim-blink shadow-[0_0_8px_#00f0ff]" />
            <span className="font-mono text-[11px] tracking-[0.28em] text-hud uppercase">
              ORBITAL INTELLIGENCE PLATFORM
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-5xl font-black leading-[0.95] tracking-tight text-ink sm:text-7xl lg:text-8xl"
          >
            <span className="block glow-text">COMMAND</span>
            <span className="block text-transparent [-webkit-text-stroke:1px_var(--color-hud)]">
              THE COSMOS
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 max-w-xl font-body text-base leading-relaxed text-ink-dim sm:text-lg"
          >
            Track every object in orbit, plan transfer windows, and stream live
            telemetry from across the solar system — all from a single deep-space
            mission console.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button size="lg" onClick={() => go("#comms")}>
              Initiate Uplink <ArrowRight className="size-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => go("#systems")}>
              <Crosshair className="size-4" /> Explore Systems
            </Button>
          </motion.div>
        </div>

        {/* ---- telemetry readout strip ---- */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line lg:grid-cols-4"
        >
          {TELEMETRY.map((m) => (
            <div
              key={m.label}
              className="hud-panel relative flex flex-col gap-1 px-5 py-5"
            >
              <Satellite className="absolute right-3 top-3 size-3.5 text-hud/40" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-ink-dim uppercase">
                {m.label}
              </span>
              <span className="font-display text-2xl font-bold text-hud glow-text-soft sm:text-3xl">
                {m.value}
                <span className="ml-1 font-mono text-xs text-ink-dim">
                  {m.unit}
                </span>
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Corner({
  className,
  pos,
}: {
  className?: string
  pos: "tl" | "tr" | "bl" | "br"
}) {
  const edges = {
    tl: "border-l border-t",
    tr: "border-r border-t",
    bl: "border-l border-b",
    br: "border-r border-b",
  }[pos]
  return (
    <span
      className={`pointer-events-none absolute z-10 size-8 border-hud/50 ${edges} ${className}`}
    />
  )
}

/* Pure-CSS / canvas-free animated star field — self-contained video fallback */
function StarField() {
  const stars = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    top: Math.random() * 100,
    left: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    delay: Math.random() * 4,
    dur: Math.random() * 3 + 2,
  }))
  return (
    <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-ink anim-flicker"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.dur}s`,
            opacity: 0.7,
          }}
        />
      ))}
      {/* drifting nebula sheen */}
      <div className="absolute -inset-1/4 bg-[radial-gradient(circle_at_70%_30%,rgba(10,132,255,0.12),transparent_55%)] anim-spin-slow" />
      <div className="absolute -inset-1/4 bg-[radial-gradient(circle_at_30%_70%,rgba(176,107,255,0.1),transparent_55%)] anim-spin-rev" />
    </div>
  )
}
