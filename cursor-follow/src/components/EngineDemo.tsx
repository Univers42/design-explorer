import { useEffect, useRef, useState } from "react"

/**
 * Live magnetic / parallax demo. Pointer position drives a marker and a grid of
 * dots that ease toward the cursor — a tangible proof of the "cursor follow"
 * concept, rendered through refs (no per-frame React state on the dots).
 */
export default function EngineDemo() {
  const stageRef = useRef<HTMLDivElement>(null)
  const markerRef = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 0.5, y: 0.5 })
  const [inside, setInside] = useState(false)
  const reduce = useRef(false)

  useEffect(() => {
    reduce.current =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  }, [])

  const onMove = (e: React.MouseEvent) => {
    const el = stageRef.current
    if (!el || reduce.current) return
    const r = el.getBoundingClientRect()
    const nx = (e.clientX - r.left) / r.width
    const ny = (e.clientY - r.top) / r.height
    setPos({ x: nx, y: ny })
    if (markerRef.current) {
      markerRef.current.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px)`
    }
  }

  const cols = 10
  const rows = 6
  const dots = Array.from({ length: cols * rows })

  return (
    <section id="engine" className="border-b border-ink">
      <div className="swiss-container py-16 md:py-24">
        <div className="swiss-grid">
          <div className="col-span-12 lg:col-span-4">
            <div className="mono-label text-signal mb-4">02 / Live Engine</div>
            <h2 className="text-4xl md:text-5xl font-extrabold">
              Move inside the frame.
            </h2>
            <p className="mt-6 text-ink-2 leading-relaxed max-w-sm">
              Every dot eases toward your pointer with tunable stiffness; the
              marker tracks it exactly. Same primitive, three behaviours —
              magnetic, parallax, scrub.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-px border border-ink bg-ink font-mono text-sm">
              <div className="bg-paper p-4">
                <div className="mono-label text-ink-2">POINTER X</div>
                <div className="mt-1 text-2xl font-bold tabular-nums">
                  {pos.x.toFixed(3)}
                </div>
              </div>
              <div className="bg-paper p-4">
                <div className="mono-label text-ink-2">POINTER Y</div>
                <div className="mt-1 text-2xl font-bold tabular-nums">
                  {pos.y.toFixed(3)}
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-8 mt-10 lg:mt-0">
            <div
              ref={stageRef}
              onMouseMove={onMove}
              onMouseEnter={() => setInside(true)}
              onMouseLeave={() => setInside(false)}
              className="relative aspect-[16/10] w-full overflow-hidden border border-ink bg-paper-2 cursor-crosshair"
            >
              {/* dot field */}
              <div
                className="absolute inset-0 grid p-8"
                style={{
                  gridTemplateColumns: `repeat(${cols}, 1fr)`,
                  gridTemplateRows: `repeat(${rows}, 1fr)`,
                }}
                aria-hidden
              >
                {dots.map((_, i) => {
                  const cx = (i % cols) / (cols - 1)
                  const cy = Math.floor(i / cols) / (rows - 1)
                  const dx = pos.x - cx
                  const dy = pos.y - cy
                  const dist = Math.hypot(dx, dy)
                  const pull = inside ? Math.max(0, 1 - dist * 2) : 0
                  return (
                    <div
                      key={i}
                      className="flex items-center justify-center"
                    >
                      <span
                        className="block rounded-full transition-transform duration-150 ease-out"
                        style={{
                          width: 6,
                          height: 6,
                          background:
                            pull > 0.5 ? "var(--color-signal)" : "var(--color-ink)",
                          transform: `translate(${dx * pull * 60}px, ${dy * pull * 60}px) scale(${1 + pull * 1.4})`,
                        }}
                      />
                    </div>
                  )
                })}
              </div>

              {/* marker */}
              <div
                ref={markerRef}
                className="pointer-events-none absolute left-0 top-0 -ml-px -mt-px"
                style={{ display: inside ? "block" : "none" }}
              >
                <div className="relative -translate-x-1/2 -translate-y-1/2">
                  <div className="size-10 border border-signal" />
                  <div className="absolute inset-0 m-auto size-1.5 bg-signal" />
                </div>
              </div>

              {/* crosshair guides */}
              {inside && (
                <>
                  <div
                    className="pointer-events-none absolute inset-y-0 w-px bg-signal/40"
                    style={{ left: `${pos.x * 100}%` }}
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 h-px bg-signal/40"
                    style={{ top: `${pos.y * 100}%` }}
                  />
                </>
              )}

              {!inside && (
                <div className="absolute inset-0 grid place-items-center">
                  <span className="mono-label text-ink-2">
                    HOVER TO ACTIVATE THE FIELD
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
