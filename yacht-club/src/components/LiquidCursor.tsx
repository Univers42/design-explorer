import { useEffect, useRef } from "react"

const POOL = 80
const SPAWN_DIST = 25
const AGE_STEP = 0.012

type Ring = { x: number; y: number; age: number; active: boolean }

/**
 * Interactive liquid ripple trail (per spec): a hidden SVG displacement filter
 * + a pool of 80 absolutely-positioned divs whose backdrop-filter is distorted.
 * Driven imperatively (refs + rAF) — never via React state — for smoothness.
 */
export function LiquidCursor() {
  const nodesRef = useRef<(HTMLDivElement | null)[]>([])
  const ringsRef = useRef<Ring[]>(
    Array.from({ length: POOL }, () => ({ x: 0, y: 0, age: 0, active: false }))
  )
  const idxRef = useRef(0)
  const lastRef = useRef({ x: 0, y: 0, has: false })

  useEffect(() => {
    // Skip on touch / reduced-motion — the trail is purely decorative.
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(hover: none)").matches
    ) {
      return
    }

    const rings = ringsRef.current

    const onMove = (e: MouseEvent) => {
      const last = lastRef.current
      if (!last.has) {
        last.x = e.clientX
        last.y = e.clientY
        last.has = true
        return
      }
      const dist = Math.hypot(e.clientX - last.x, e.clientY - last.y)
      if (dist > SPAWN_DIST) {
        const i = idxRef.current
        rings[i].x = e.clientX
        rings[i].y = e.clientY
        rings[i].age = 0
        rings[i].active = true
        idxRef.current = (i + 1) % POOL
        last.x = e.clientX
        last.y = e.clientY
      }
    }

    let raf = 0
    const step = () => {
      raf = requestAnimationFrame(step)
      for (let i = 0; i < POOL; i++) {
        const node = nodesRef.current[i]
        if (!node) continue
        const r = rings[i]
        if (!r.active) {
          if (node.style.opacity !== "0") node.style.opacity = "0"
          continue
        }
        r.age += AGE_STEP
        if (r.age >= 1) {
          r.active = false
          node.style.opacity = "0"
          node.style.transform = "translate(-50%, -50%) scale(0)"
          continue
        }
        const size = 20 + r.age * 280
        const opacity = 1 - Math.pow(r.age, 1.2)
        node.style.width = `${size}px`
        node.style.height = `${size}px`
        node.style.left = `${r.x}px`
        node.style.top = `${r.y}px`
        node.style.opacity = String(Math.max(0, opacity))
        node.style.transform = "translate(-50%, -50%) scale(1)"
      }
    }

    window.addEventListener("mousemove", onMove)
    raf = requestAnimationFrame(step)
    return () => {
      window.removeEventListener("mousemove", onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <svg className="hidden" aria-hidden="true">
        <filter id="liquid-trail">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.02"
            numOctaves={2}
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale={30}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      <div
        className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
        aria-hidden="true"
      >
        {Array.from({ length: POOL }).map((_, i) => (
          <div
            key={i}
            ref={(el) => {
              nodesRef.current[i] = el
            }}
            className="absolute rounded-full"
            style={{
              left: 0,
              top: 0,
              width: 20,
              height: 20,
              opacity: 0,
              transform: "translate(-50%, -50%)",
              backdropFilter: "url(#liquid-trail) blur(1px)",
              WebkitBackdropFilter: "url(#liquid-trail) blur(1px)",
              boxShadow:
                "inset 0 0 30px rgba(255,255,255,0.1), 0 0 15px rgba(147,197,253,0.15)",
              willChange: "transform, opacity, width, height, left, top",
            }}
          />
        ))}
      </div>
    </>
  )
}
