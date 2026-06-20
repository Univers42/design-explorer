import { useEffect, useRef, useState } from "react"
import { ArrowRight, MousePointer2, Sparkles } from "lucide-react"
import RevealLayer from "./RevealLayer"

const GRID_CELL = 48
const EASE_SMOOTH = 0.1
const EASE_GRID = 0.06

// Reveal image is hosted same-origin (downloaded at build time → /reveal.webp).
const REVEAL_IMG = "/reveal.webp"

export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null)
  const mouse = useRef({ x: 0, y: 0 })
  const smooth = useRef({ x: 0, y: 0 })
  const gridOffset = useRef({ x: 0, y: 0 })
  const reduced = useRef(false)

  const [cursorPos, setCursorPos] = useState({ x: -1000, y: -1000 })
  const [grid, setGrid] = useState({ x: 0, y: 0 })
  const [active, setActive] = useState(false)

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }
    }
    const onEnter = () => setActive(true)
    const onLeave = () => setActive(false)

    window.addEventListener("mousemove", onMove)
    const stage = stageRef.current
    stage?.addEventListener("mouseenter", onEnter)
    stage?.addEventListener("mouseleave", onLeave)

    let raf = 0
    const loop = () => {
      const s = smooth.current
      s.x += (mouse.current.x - s.x) * EASE_SMOOTH
      s.y += (mouse.current.y - s.y) * EASE_SMOOTH

      const rect = stage?.getBoundingClientRect()
      if (rect) {
        const cx = (s.x - rect.left) / rect.width - 0.5
        const cy = (s.y - rect.top) / rect.height - 0.5
        gridOffset.current.x += (cx * 16 - gridOffset.current.x) * EASE_GRID
        gridOffset.current.y += (cy * 16 - gridOffset.current.y) * EASE_GRID
        setGrid({ x: gridOffset.current.x, y: gridOffset.current.y })
      }
      setCursorPos({ x: s.x, y: s.y })
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener("mousemove", onMove)
      stage?.removeEventListener("mouseenter", onEnter)
      stage?.removeEventListener("mouseleave", onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section
      id="hero"
      ref={stageRef}
      className="relative overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:pt-36"
    >
      {/* Drifting clay blobs */}
      <div
        aria-hidden
        className="drift-a squish-loop absolute -left-24 top-24 h-72 w-72 bg-clay-violet-soft/60 blur-[2px]"
        style={{ borderRadius: "45% 55% 60% 40% / 50% 45% 55% 50%" }}
      />
      <div
        aria-hidden
        className="drift-b squish-loop absolute -right-20 top-10 h-80 w-80 bg-clay-pink-soft/55 blur-[2px]"
        style={{ borderRadius: "55% 45% 40% 60% / 45% 55% 45% 55%" }}
      />
      <div
        aria-hidden
        className="drift-c absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-clay-sky/40 blur-[2px]"
      />

      {/* Moving SVG grid */}
      <svg
        aria-hidden
        className="absolute inset-0 h-full w-full opacity-10"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="reveal-grid"
            width={GRID_CELL}
            height={GRID_CELL}
            patternUnits="userSpaceOnUse"
            x={grid.x}
            y={grid.y}
          >
            <path
              d={`M ${GRID_CELL} 0 L 0 0 0 ${GRID_CELL}`}
              fill="none"
              stroke="#7c3aed"
              strokeWidth="0.8"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#reveal-grid)" />
      </svg>

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Copy column */}
        <div className="text-center lg:text-left">
          <span className="clay-soft inline-flex items-center gap-2 px-4 py-2 text-sm font-bold text-clay-violet">
            <Sparkles className="size-4" />
            Move your light — reveal your story
          </span>

          <h1 className="mt-6 text-balance text-5xl text-clay-ink sm:text-6xl lg:text-7xl">
            See what your{" "}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-br from-clay-violet to-clay-pink bg-clip-text text-transparent">
                body
              </span>
            </span>{" "}
            has been hiding.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg font-medium leading-relaxed text-clay-muted lg:mx-0">
            Reveal Hero is the tactile sleep-and-recovery band that surfaces the
            signals beneath the surface — and tells you exactly what to do next.
          </p>

          <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:items-start lg:justify-start">
            <a
              href="#plans"
              className="clay-btn group inline-flex cursor-pointer items-center gap-2 px-7 py-4 text-base font-extrabold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-clay-violet/40"
            >
              Reveal my Hero
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#science"
              className="clay-soft inline-flex cursor-pointer items-center gap-2 px-7 py-4 text-base font-extrabold text-clay-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-clay-violet/40"
            >
              See the science
            </a>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-sm font-semibold text-clay-muted lg:justify-start">
            <MousePointer2 className="size-4 text-clay-violet" />
            Hover the device to move the spotlight
          </div>
        </div>

        {/* Reveal stage — clay-framed device window */}
        <div className="relative">
          <div className="clay clay-xl float-y relative aspect-[4/5] overflow-hidden p-3">
            {/* Hidden-then-revealed image lives here, masked by the cursor */}
            <div className="relative h-full w-full overflow-hidden rounded-[2.7rem] bg-gradient-to-br from-clay-bg-2 to-[#e3dcf4]">
              {/* faint resting hint of the image */}
              <div
                aria-hidden
                className="absolute inset-0 bg-cover bg-center opacity-[0.06] grayscale"
                style={{ backgroundImage: `url(${REVEAL_IMG})` }}
              />
              {/* "before" placeholder copy under the dark */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-8 text-center">
                <span className="clay-blob flex size-16 items-center justify-center bg-gradient-to-br from-clay-violet-soft to-clay-violet text-white">
                  <Sparkles className="size-7" />
                </span>
                <p className="font-display text-xl font-extrabold text-clay-ink">
                  Beneath the surface
                </p>
                <p className="max-w-[16rem] text-sm font-medium text-clay-muted">
                  Sweep your cursor across to reveal what your night really looked
                  like.
                </p>
              </div>

              {/* The spotlight reveal overlay */}
              <RevealLayer cursor={cursorPos} image={REVEAL_IMG} active={active} />
            </div>
          </div>

          {/* Floating clay stat tiles */}
          <div className="clay-blob absolute -left-4 top-8 hidden bg-clay-surface px-4 py-3 sm:block">
            <p className="font-display text-2xl font-black text-clay-violet">8.1</p>
            <p className="text-xs font-bold text-clay-muted">sleep score</p>
          </div>
          <div className="clay-blob absolute -right-4 bottom-12 hidden bg-clay-surface px-4 py-3 sm:block">
            <p className="font-display text-2xl font-black text-clay-pink">+22%</p>
            <p className="text-xs font-bold text-clay-muted">deep sleep</p>
          </div>
        </div>
      </div>
    </section>
  )
}
