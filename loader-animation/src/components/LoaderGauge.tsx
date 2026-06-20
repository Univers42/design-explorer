import { useEffect, useState } from "react"

/**
 * A realistic brass loading gauge: bezel, glass dome, tick marks,
 * sweeping needle and a live odometer counter. Pure CSS/SVG, no images.
 */
export function LoaderGauge() {
  const [pct, setPct] = useState(0)

  // Looping 0 -> 100 odometer to mirror the needle sweep feel.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      setPct(100)
      return
    }
    let raf = 0
    let start = performance.now()
    const tick = (now: number) => {
      const t = ((now - start) % 5200) / 5200 // 5.2s loop (2.6s up + 2.6s down)
      const v = t < 0.5 ? t * 2 : (1 - t) * 2
      setPct(v * 100)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const ticks = Array.from({ length: 27 })

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[20rem]">
      {/* Outer brass bezel */}
      <div className="brass bevel-brass absolute inset-0 rounded-full" />
      {/* Knurled ring */}
      <div
        className="absolute inset-[6%] rounded-full"
        style={{
          background:
            "repeating-conic-gradient(from 0deg, #8a6722 0deg 3deg, #d6ab4e 3deg 6deg)",
          boxShadow: "inset 0 0 12px rgba(0,0,0,0.55)",
        }}
      />
      {/* Recessed dark dial face */}
      <div
        className="absolute inset-[12%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 38% 30%, #20242c 0%, #14171d 55%, #0a0c10 100%)",
          boxShadow:
            "inset 0 6px 16px rgba(0,0,0,0.8), inset 0 -2px 6px rgba(255,255,255,0.06)",
        }}
      >
        {/* Tick marks */}
        {ticks.map((_, i) => {
          const angle = -130 + (i / (ticks.length - 1)) * 260
          const major = i % 5 === 0
          return (
            <div
              key={i}
              className="absolute left-1/2 top-1/2"
              style={{ transform: `rotate(${angle}deg)` }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: "calc(-50% + 6px)",
                  width: major ? 3 : 1.5,
                  height: major ? 14 : 8,
                  marginLeft: major ? -1.5 : -0.75,
                  transform: "translateY(-105px)",
                  borderRadius: 2,
                  background: major ? "#f4d98a" : "#9aa0ac",
                  boxShadow: major ? "0 0 4px rgba(244,217,138,0.6)" : "none",
                }}
              />
            </div>
          )
        })}

        {/* Brand engraving */}
        <span className="absolute left-1/2 top-[30%] -translate-x-1/2 font-serif text-sm italic text-brass-light/70">
          LoomKit
        </span>

        {/* Digital odometer readout */}
        <div className="absolute left-1/2 top-[60%] -translate-x-1/2">
          <span className="font-mono text-3xl font-bold tabular-nums text-brass-light drop-shadow-[0_0_8px_rgba(244,217,138,0.5)]">
            {Math.round(pct).toString().padStart(3, "0")}
          </span>
          <span className="ml-0.5 text-sm font-semibold text-steel">%</span>
        </div>

        {/* Needle */}
        <div
          className="absolute bottom-1/2 left-1/2"
          style={{
            transform: `translateX(-50%) rotate(${-130 + (pct / 100) * 260}deg)`,
            transformOrigin: "bottom center",
            transition: "transform 0.08s linear",
          }}
        >
          <div
            style={{
              width: 4,
              height: 96,
              borderRadius: 4,
              background:
                "linear-gradient(to top, #8a6722 0%, #f4d98a 60%, #fff6d8 100%)",
              boxShadow: "0 0 8px rgba(244,217,138,0.7), 0 2px 4px rgba(0,0,0,0.5)",
            }}
          />
        </div>

        {/* Center cap */}
        <div className="brass bevel-brass absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full" />
      </div>

      {/* Glass dome reflection */}
      <div
        className="pointer-events-none absolute inset-[12%] rounded-full"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.05) 25%, rgba(255,255,255,0) 45%)",
        }}
      />
    </div>
  )
}
