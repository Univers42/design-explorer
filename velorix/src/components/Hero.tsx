import { useRef, useState } from "react"
import { motion } from "motion/react"
import { ArrowRight, Play, Gauge, TrendingUp } from "lucide-react"
import { VideoBg } from "./VideoBg"
import { HERO_STATS } from "@/data"

const VIDEO_SRC = "/hero.mp4"

/** Rotating beveled metal-and-gold cube — the "investment core". */
function Core() {
  const size = 168
  const half = size / 2
  const faces = [
    { t: `rotateY(0deg) translateZ(${half}px)`, gold: true },
    { t: `rotateY(90deg) translateZ(${half}px)`, gold: false },
    { t: `rotateY(180deg) translateZ(${half}px)`, gold: false },
    { t: `rotateY(270deg) translateZ(${half}px)`, gold: true },
    { t: `rotateX(90deg) translateZ(${half}px)`, gold: false },
    { t: `rotateX(-90deg) translateZ(${half}px)`, gold: false },
  ]
  return (
    <div className="stage relative grid place-items-center">
      {/* pulse rings on the floor */}
      <span className="pulse-ring absolute h-40 w-40 rounded-full border border-gold-500/40" />
      <span
        className="pulse-ring absolute h-40 w-40 rounded-full border border-gold-500/30"
        style={{ animationDelay: "1.6s" }}
      />
      <div className="float">
        <div
          className="core relative"
          style={{ width: size, height: size, transformStyle: "preserve-3d" }}
        >
          {faces.map((f, i) => (
            <div
              key={i}
              className={`core-face ${f.gold ? "core-face--gold" : ""} grid place-items-center`}
              style={{ width: size, height: size, transform: f.t }}
            >
              {f.gold && (
                <span className="font-display text-3xl font-extrabold gold-text">VX</span>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* cast shadow on the floor */}
      <div className="absolute -bottom-10 h-6 w-44 rounded-[50%] bg-navy-950/80 blur-xl" />
    </div>
  )
}

/** Mouse-parallax tilting metal instrument panel with a live gauge. */
function GaugePanel() {
  const ref = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    setTilt({ x: py * -10, y: px * 12 })
  }

  return (
    <div className="stage">
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        className="panel-3d preserve-3d relative rounded-3xl p-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      >
        <div className="flex items-center justify-between" style={{ transform: "translateZ(30px)" }}>
          <div className="flex items-center gap-2">
            <Gauge className="h-4 w-4 text-gold-400" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel-300 engrave">
              Portfolio yield
            </span>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-forest/15 px-2.5 py-1 text-[11px] font-semibold text-forest ring-1 ring-forest/30">
            <TrendingUp className="h-3 w-3" /> Live
          </span>
        </div>

        {/* gauge */}
        <div className="relative mx-auto mt-5 h-28 w-56" style={{ transform: "translateZ(40px)" }}>
          <svg viewBox="0 0 200 110" className="h-full w-full">
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#0f4d78" />
                <stop offset="0.6" stopColor="#f5b820" />
                <stop offset="1" stopColor="#ffd23f" />
              </linearGradient>
            </defs>
            <path
              d="M16 100 A84 84 0 0 1 184 100"
              fill="none"
              stroke="#062742"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M16 100 A84 84 0 0 1 184 100"
              fill="none"
              stroke="url(#g)"
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray="264"
              strokeDashoffset="58"
            />
          </svg>
          <span
            className="needle absolute bottom-2.5 left-1/2 h-20 w-[3px] -translate-x-1/2 rounded-full"
            style={{ background: "linear-gradient(#ffd23f,#c98910)" }}
          />
          <span className="absolute bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full chip-3d" />
          <div className="absolute inset-x-0 bottom-0 text-center">
            <span className="font-display text-3xl font-extrabold gold-text shimmer">18.6%</span>
            <p className="font-mono text-[10px] uppercase tracking-widest text-steel-400">Net IRR</p>
          </div>
        </div>

        {/* mini bars */}
        <div
          className="mt-5 flex items-end justify-between gap-1.5"
          style={{ transform: "translateZ(24px)" }}
        >
          {[40, 62, 48, 78, 56, 90, 70, 96].map((h, i) => (
            <span
              key={i}
              className="grow-bar flex-1 rounded-t-sm"
              style={{
                height: `${h * 0.5 + 16}px`,
                background: "linear-gradient(180deg,#f5b820,#0a3a5e)",
                animationDelay: `${i * 90}ms`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <VideoBg src={VIDEO_SRC} />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* left: copy */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="chip-3d inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-steel-200"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-forest shadow-[0_0_8px] shadow-forest" />
            Industrial private capital · est. 2009
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-[2.7rem] font-extrabold leading-[1.02] tracking-tight text-steel-100 sm:text-6xl lg:text-[4.1rem]"
          >
            We own the
            <br />
            <span className="gold-text">machines</span> that
            <br />
            build returns.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-steel-300 sm:text-lg"
          >
            Velorix acquires and operates the factories, freight terminals, energy and
            machinery that power the real economy — engineering them into durable,
            inflation-resistant cash flow for institutional and accredited investors.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#funds"
              className="rake group inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold gold-foil"
            >
              Explore our funds
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#thesis"
              className="chip-3d inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold text-steel-100 transition-transform hover:-translate-y-0.5"
            >
              <Play className="h-4 w-4 text-gold-400" />
              The thesis
            </a>
          </motion.div>

          {/* stats */}
          <motion.dl
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid max-w-lg grid-cols-3 gap-3"
          >
            {HERO_STATS.map((s) => (
              <div key={s.label} className="panel-3d rounded-2xl px-3 py-4 text-center">
                <dd className="font-display text-2xl font-extrabold gold-text sm:text-3xl">
                  {s.value}
                </dd>
                <dt className="mt-1 text-[11px] leading-tight text-steel-400">{s.label}</dt>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* right: 3D showpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center gap-10"
        >
          <div className="pt-6">
            <Core />
          </div>
          <div className="w-full max-w-sm">
            <GaugePanel />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
