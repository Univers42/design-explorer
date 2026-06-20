import { useEffect, useState } from "react"

function useLoop(period = 2400) {
  const [t, setT] = useState(0)
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      setT(0.7)
      return
    }
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      setT(((now - start) % period) / period)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [period])
  return t
}

/** Leather + brass progress rail */
export function RailLoader() {
  const t = useLoop(2800)
  const pct = (t < 0.5 ? t * 2 : (1 - t) * 2) * 100
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-4">
      <span className="font-mono text-xs uppercase tracking-wider text-parchment/60">
        Booting workshop
      </span>
      <div
        className="h-3 w-4/5 rounded-full"
        style={{
          background: "linear-gradient(180deg,#3a2a18,#221710)",
          boxShadow: "inset 0 2px 5px rgba(0,0,0,0.7)",
        }}
      >
        <div
          className="h-full rounded-full"
          style={{
            width: `${pct}%`,
            background:
              "linear-gradient(180deg,#fbeaad,#f0cf78 40%,#d6ab4e 70%,#a87f2b)",
            boxShadow: "0 0 8px rgba(244,217,138,0.7),inset 0 1px 0 rgba(255,255,255,0.7)",
          }}
        />
      </div>
      <span className="font-mono text-xs font-bold text-brass-light">
        {Math.round(pct).toString().padStart(3, "0")}%
      </span>
    </div>
  )
}

/** Spinning brass cog */
export function CogLoader() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="spin-slow relative h-20 w-20">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <defs>
            <radialGradient id="cog" cx="38%" cy="32%">
              <stop offset="0%" stopColor="#fff6d8" />
              <stop offset="40%" stopColor="#f0cf78" />
              <stop offset="75%" stopColor="#c9a44c" />
              <stop offset="100%" stopColor="#8a6722" />
            </radialGradient>
          </defs>
          <g fill="url(#cog)" stroke="#6b4f33" strokeWidth="1">
            {Array.from({ length: 10 }).map((_, i) => {
              const a = (i / 10) * Math.PI * 2
              const x = 50 + Math.cos(a) * 44
              const y = 50 + Math.sin(a) * 44
              return <rect key={i} x={x - 6} y={y - 6} width="12" height="12" transform={`rotate(${(i / 10) * 360} ${x} ${y})`} rx="2" />
            })}
            <circle cx="50" cy="50" r="34" />
          </g>
          <circle cx="50" cy="50" r="14" fill="#1b120a" />
          <circle cx="44" cy="44" r="4" fill="rgba(255,255,255,0.25)" />
        </svg>
      </div>
    </div>
  )
}

/** Pulsing leather buttons (dots) */
export function DotsLoader() {
  return (
    <div className="flex h-full w-full items-center justify-center gap-3">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="brass bevel-brass h-5 w-5 rounded-full"
          style={{
            animation: "tick 1.4s ease-in-out infinite",
            animationDelay: `${i * 0.18}s`,
          }}
        />
      ))}
    </div>
  )
}

/** Odometer flip counter */
export function OdometerLoader() {
  const t = useLoop(3200)
  const pct = Math.round((t < 0.5 ? t * 2 : (1 - t) * 2) * 100)
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="brushed inset-well flex items-baseline gap-1 rounded-xl px-4 py-2">
        <span className="emboss-brass font-mono text-4xl font-bold tabular-nums text-walnut">
          {pct.toString().padStart(3, "0")}
        </span>
        <span className="text-xs font-bold text-leather-dark">%</span>
      </div>
    </div>
  )
}

/** Shimmering skeleton bars on parchment */
export function SkeletonLoader() {
  return (
    <div className="flex h-full w-full flex-col justify-center gap-2.5 px-6">
      {[100, 80, 92, 60].map((w, i) => (
        <div
          key={i}
          className="shimmer h-3.5 rounded-full"
          style={{
            width: `${w}%`,
            background:
              "linear-gradient(90deg,#cabd9f 0%,#efe7d6 40%,#cabd9f 80%)",
            boxShadow: "inset 0 1px 2px rgba(0,0,0,0.2)",
          }}
        />
      ))}
    </div>
  )
}

/** Sweeping radial dial (compact gauge) */
export function DialLoader() {
  const t = useLoop(2600)
  const deg = -120 + (t < 0.5 ? t * 2 : (1 - t) * 2) * 240
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div
        className="relative h-24 w-24 rounded-full"
        style={{
          background: "radial-gradient(circle at 38% 30%,#20242c,#0a0c10)",
          boxShadow: "inset 0 4px 10px rgba(0,0,0,0.8)",
        }}
      >
        <div
          className="absolute bottom-1/2 left-1/2"
          style={{ transform: `translateX(-50%) rotate(${deg}deg)`, transformOrigin: "bottom center" }}
        >
          <div
            style={{
              width: 3,
              height: 38,
              borderRadius: 3,
              background: "linear-gradient(to top,#8a6722,#f4d98a,#fff6d8)",
              boxShadow: "0 0 6px rgba(244,217,138,0.7)",
            }}
          />
        </div>
        <div className="brass bevel-brass absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full" />
      </div>
    </div>
  )
}
