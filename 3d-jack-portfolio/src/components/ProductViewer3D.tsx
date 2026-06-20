import { useEffect, useRef, useState } from "react"
import { Plus, RotateCcw, ZoomIn, ZoomOut, Box, Hand, Sparkles } from "lucide-react"
import { MATERIALS, HOTSPOTS } from "@/data"
import { cn } from "@/lib/utils"

/**
 * The signature "3D Product Preview" surface.
 * A CSS-3D octagonal prism that you can DRAG to rotate, scroll/buttons to ZOOM,
 * auto-orbits when idle, with a MATERIAL switcher and HOTSPOT annotations.
 * Pure CSS transforms — fast, no WebGL dependency, but the full product-preview UX.
 */

const FACES = 8
const RADIUS = 120 // px — half-width of the prism

export function ProductViewer3D() {
  const stageRef = useRef<HTMLDivElement>(null)
  const [rotY, setRotY] = useState(-24)
  const [rotX, setRotX] = useState(-8)
  const [zoom, setZoom] = useState(1)
  const [dragging, setDragging] = useState(false)
  const [auto, setAuto] = useState(true)
  const [materialId, setMaterialId] = useState(MATERIALS[0].id)
  const [openSpot, setOpenSpot] = useState<string | null>(null)
  const last = useRef({ x: 0, y: 0 })
  const reduce = useRef(false)

  const material = MATERIALS.find((m) => m.id === materialId) ?? MATERIALS[0]

  useEffect(() => {
    reduce.current =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  }, [])

  // Auto-orbit when idle (orbit controls feel).
  useEffect(() => {
    if (!auto || dragging || reduce.current) return
    let raf = 0
    const tick = () => {
      setRotY((y) => y + 0.25)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [auto, dragging])

  function startDrag(clientX: number, clientY: number) {
    setDragging(true)
    setAuto(false)
    setOpenSpot(null)
    last.current = { x: clientX, y: clientY }
  }
  function moveDrag(clientX: number, clientY: number) {
    if (!dragging) return
    const dx = clientX - last.current.x
    const dy = clientY - last.current.y
    setRotY((y) => y + dx * 0.5)
    setRotX((x) => Math.max(-45, Math.min(45, x - dy * 0.35)))
    last.current = { x: clientX, y: clientY }
  }
  function endDrag() {
    setDragging(false)
  }

  // Pointer handlers (mouse + touch unified)
  function onPointerDown(e: React.PointerEvent) {
    ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
    startDrag(e.clientX, e.clientY)
  }
  function onPointerMove(e: React.PointerEvent) {
    moveDrag(e.clientX, e.clientY)
  }
  function onWheel(e: React.WheelEvent) {
    setZoom((z) => Math.max(0.6, Math.min(1.8, z - e.deltaY * 0.0012)))
  }

  function reset() {
    setRotY(-24)
    setRotX(-8)
    setZoom(1)
    setAuto(true)
    setOpenSpot(null)
  }

  return (
    <div className="relative w-full">
      {/* Stage */}
      <div
        ref={stageRef}
        className={cn(
          "product-stage panel-edge relative aspect-square w-full select-none overflow-hidden rounded-stage",
          dragging ? "cursor-grabbing" : "cursor-grab"
        )}
        style={{ touchAction: "none" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onWheel={onWheel}
        role="img"
        aria-label={`Interactive 3D product preview rendered in ${material.name}. Drag to rotate, scroll to zoom.`}
      >
        {/* chrome halo glow */}
        <div className="chrome-halo animate-spin-slow pointer-events-none absolute left-1/2 top-1/2 h-[150%] w-[150%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.12] blur-2xl" />

        {/* grid floor */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(215,226,234,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(215,226,234,0.12) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            transform: "perspective(500px) rotateX(62deg)",
            transformOrigin: "bottom",
            maskImage: "linear-gradient(to top, black, transparent)",
            WebkitMaskImage: "linear-gradient(to top, black, transparent)",
          }}
        />

        {/* 3D scene */}
        <div className="perspective-far absolute inset-0 grid place-items-center">
          <div
            className="preserve-3d relative"
            style={{
              width: RADIUS * 2,
              height: RADIUS * 2.2,
              transform: `scale(${zoom}) rotateX(${rotX}deg) rotateY(${rotY}deg)`,
              transition: dragging ? "none" : "transform 0.12s linear",
            }}
          >
            {/* octagonal prism faces */}
            {Array.from({ length: FACES }).map((_, i) => {
              const angle = (360 / FACES) * i
              return (
                <div
                  key={i}
                  className="absolute left-1/2 top-0 h-full"
                  style={{
                    width: `${(2 * Math.PI * RADIUS) / FACES + 6}px`,
                    marginLeft: `-${(2 * Math.PI * RADIUS) / FACES / 2}px`,
                    transform: `rotateY(${angle}deg) translateZ(${RADIUS}px)`,
                    background: material.face,
                    borderLeft: `1px solid ${material.edge}33`,
                    borderRight: `1px solid ${material.edge}33`,
                    boxShadow: `inset 0 0 60px rgba(0,0,0,0.45), inset 0 1px 0 ${material.edge}55`,
                  }}
                >
                  {i === 0 && (
                    <div className="grid h-full place-items-center">
                      <Box
                        className="h-10 w-10 opacity-70"
                        style={{ color: material.edge }}
                        strokeWidth={1.2}
                      />
                    </div>
                  )}
                </div>
              )
            })}
            {/* top cap */}
            <div
              className="absolute left-1/2 top-0"
              style={{
                width: RADIUS * 1.9,
                height: RADIUS * 1.9,
                marginLeft: -(RADIUS * 1.9) / 2,
                borderRadius: "50%",
                transform: `rotateX(90deg) translateZ(${RADIUS * 1.1}px)`,
                background: material.face,
                boxShadow: `inset 0 0 40px rgba(0,0,0,0.5)`,
                border: `1px solid ${material.edge}44`,
              }}
            />
          </div>
        </div>

        {/* contact shadow */}
        <div className="stage-floor pointer-events-none absolute bottom-6 left-1/2 h-12 w-2/3 -translate-x-1/2" />

        {/* Hotspot annotations */}
        {HOTSPOTS.map((h) => (
          <div
            key={h.id}
            className="absolute z-20"
            style={{ left: `${h.x}%`, top: `${h.y}%` }}
          >
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => setOpenSpot((s) => (s === h.id ? null : h.id))}
              className="hotspot-ring grid h-6 w-6 cursor-pointer place-items-center rounded-full bg-[#6db4ff] text-[#06121f] outline-none transition-transform hover:scale-110 focus-visible:ring-2 focus-visible:ring-[#6db4ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0c0c]"
              aria-label={`Show detail: ${h.title}`}
              aria-expanded={openSpot === h.id}
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={3} />
            </button>
            {openSpot === h.id && (
              <div className="panel-edge absolute left-8 top-0 z-30 w-52 rounded-xl bg-panel/95 p-3 backdrop-blur">
                <p className="text-sm font-medium text-ink">{h.title}</p>
                <p className="mt-1 text-[0.78rem] font-light leading-snug text-ink-dim">
                  {h.body}
                </p>
              </div>
            )}
          </div>
        ))}

        {/* drag hint */}
        <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full border border-line bg-stage/60 px-3 py-1.5 text-[0.7rem] uppercase tracking-wider text-ink-dim backdrop-blur">
          <Hand className="h-3.5 w-3.5" /> drag to spin
        </div>

        {/* zoom controls */}
        <div className="absolute right-4 top-4 flex flex-col gap-2">
          <ViewerBtn label="Zoom in" onClick={() => setZoom((z) => Math.min(1.8, z + 0.15))}>
            <ZoomIn className="h-4 w-4" />
          </ViewerBtn>
          <ViewerBtn label="Zoom out" onClick={() => setZoom((z) => Math.max(0.6, z - 0.15))}>
            <ZoomOut className="h-4 w-4" />
          </ViewerBtn>
          <ViewerBtn label="Reset view" onClick={reset}>
            <RotateCcw className="h-4 w-4" />
          </ViewerBtn>
        </div>

        {/* auto-orbit toggle */}
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => setAuto((a) => !a)}
          className={cn(
            "absolute bottom-4 right-4 z-20 flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-[0.72rem] uppercase tracking-wider backdrop-blur transition-colors focus-visible:ring-2 focus-visible:ring-silver-hi focus-visible:outline-none",
            auto
              ? "border-silver-hi/40 bg-silver-hi/10 text-silver-hi"
              : "border-line bg-stage/60 text-ink-dim hover:text-ink"
          )}
          aria-pressed={auto}
        >
          <Sparkles className="h-3.5 w-3.5" /> {auto ? "orbiting" : "orbit"}
        </button>
      </div>

      {/* Material switcher */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <span className="text-[0.7rem] uppercase tracking-[0.18em] text-ink-dim">
          Material
        </span>
        <div className="flex flex-wrap gap-2">
          {MATERIALS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMaterialId(m.id)}
              className={cn(
                "group flex cursor-pointer items-center gap-2 rounded-full border py-1 pl-1 pr-3 text-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver-hi",
                materialId === m.id
                  ? "border-silver-hi/60 bg-panel text-ink shadow-float"
                  : "border-line bg-stage-2 text-ink-dim hover:border-line-strong hover:text-ink"
              )}
              aria-pressed={materialId === m.id}
            >
              <span
                className="h-5 w-5 rounded-full ring-1 ring-inset ring-white/15"
                style={{ background: m.swatch }}
              />
              {m.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function ViewerBtn({
  children,
  label,
  onClick,
}: {
  children: React.ReactNode
  label: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={onClick}
      aria-label={label}
      className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-line bg-stage/60 text-ink-dim backdrop-blur transition-colors hover:border-line-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver-hi"
    >
      {children}
    </button>
  )
}
