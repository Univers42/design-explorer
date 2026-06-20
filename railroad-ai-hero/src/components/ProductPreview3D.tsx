import { useCallback, useEffect, useRef, useState } from "react"
import { motion } from "motion/react"
import {
  RotateCw,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Box,
  Hand,
} from "lucide-react"
import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ *
 *  3D PRODUCT PREVIEW — the showpiece.
 *  A stylized "Railroad.ai Control Unit" rendered as a CSS-3D cube
 *  rig you can drag-to-spin, scroll/pinch to zoom, snap-rotate, and
 *  recolor via a material switcher. Hotspots annotate the hardware.
 * ------------------------------------------------------------------ */

type Material = {
  id: string
  label: string
  swatch: string
  /* face gradients */
  faceA: string
  faceB: string
  faceTop: string
  edge: string
  accent: string
}

const MATERIALS: Material[] = [
  {
    id: "graphite",
    label: "Graphite",
    swatch: "linear-gradient(135deg,#3a4150,#1b212c)",
    faceA: "linear-gradient(160deg,#2c333f 0%,#1a2029 100%)",
    faceB: "linear-gradient(160deg,#222833 0%,#13181f 100%)",
    faceTop: "linear-gradient(160deg,#454d5c 0%,#2b323d 100%)",
    edge: "#0d1117",
    accent: "#3b82f6",
  },
  {
    id: "signal",
    label: "Signal Red",
    swatch: "linear-gradient(135deg,#ff6a5a,#c8351f)",
    faceA: "linear-gradient(160deg,#e74a36 0%,#b32a17 100%)",
    faceB: "linear-gradient(160deg,#c8351f 0%,#8e1d0e 100%)",
    faceTop: "linear-gradient(160deg,#ff7d6a 0%,#d23b25 100%)",
    edge: "#6b1407",
    accent: "#ffffff",
  },
  {
    id: "platinum",
    label: "Platinum",
    swatch: "linear-gradient(135deg,#f4f6f9,#c2c8d2)",
    faceA: "linear-gradient(160deg,#f6f8fb 0%,#d7dce3 100%)",
    faceB: "linear-gradient(160deg,#dde2e9 0%,#bcc3cd 100%)",
    faceTop: "linear-gradient(160deg,#ffffff 0%,#e4e8ee 100%)",
    edge: "#aab1bd",
    accent: "#1d4ed8",
  },
  {
    id: "verdant",
    label: "Verdant",
    swatch: "linear-gradient(135deg,#3ad29f,#0f8f66)",
    faceA: "linear-gradient(160deg,#2bbf8d 0%,#108a62 100%)",
    faceB: "linear-gradient(160deg,#129a6d 0%,#0a6647 100%)",
    faceTop: "linear-gradient(160deg,#52e0b0 0%,#1aa madness)",
    edge: "#064630",
    accent: "#04231a",
  },
]
// fix the bad gradient above
MATERIALS[3].faceTop = "linear-gradient(160deg,#52e0b0 0%,#1aa97a 100%)"

const HOTSPOTS = [
  { id: "lidar", x: 30, y: 22, title: "Solid-state LiDAR", body: "240° track scan, 0.9° resolution, 200 m range." },
  { id: "edge", x: 72, y: 46, title: "Edge AI core", body: "On-unit inference at 84 TOPS — no cloud round-trip." },
  { id: "comms", x: 46, y: 74, title: "Dual-redundant comms", body: "5G + satellite failover, end-to-end encrypted." },
]

export function ProductPreview3D() {
  const stageRef = useRef<HTMLDivElement>(null)
  const [rotX, setRotX] = useState(-14)
  const [rotY, setRotY] = useState(28)
  const [zoom, setZoom] = useState(1)
  const [material, setMaterial] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [autoSpin, setAutoSpin] = useState(true)
  const [activeSpot, setActiveSpot] = useState<string | null>(null)

  const last = useRef({ x: 0, y: 0 })
  const pinch = useRef<number | null>(null)

  const m = MATERIALS[material]

  // idle auto-orbit (paused on drag / reduced motion)
  useEffect(() => {
    if (!autoSpin || dragging) return
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    if (reduce) return
    let raf = 0
    const tick = () => {
      setRotY((y) => y + 0.18)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [autoSpin, dragging])

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
    setDragging(true)
    setAutoSpin(false)
    last.current = { x: e.clientX, y: e.clientY }
  }, [])

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragging) return
      const dx = e.clientX - last.current.x
      const dy = e.clientY - last.current.y
      last.current = { x: e.clientX, y: e.clientY }
      setRotY((y) => y + dx * 0.5)
      setRotX((x) => Math.max(-60, Math.min(60, x - dy * 0.5)))
    },
    [dragging]
  )

  const endDrag = useCallback(() => setDragging(false), [])

  const onWheel = useCallback((e: React.WheelEvent) => {
    setZoom((z) => Math.max(0.5, Math.min(2, z - e.deltaY * 0.0012)))
  }, [])

  // touch pinch-to-zoom
  const onTouchMove = useCallback((e: React.TouchEvent) => {
    if (e.touches.length !== 2) return
    const [a, b] = [e.touches[0], e.touches[1]]
    const dist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)
    if (pinch.current != null) {
      setZoom((z) => Math.max(0.5, Math.min(2, z + (dist - pinch.current!) * 0.004)))
    }
    pinch.current = dist
  }, [])
  const onTouchEnd = useCallback(() => {
    pinch.current = null
  }, [])

  const snap = useCallback(() => {
    setAutoSpin(false)
    setRotX(-14)
    setRotY((y) => Math.round(y / 90) * 90 + 28)
  }, [])

  const reset = useCallback(() => {
    setRotX(-14)
    setRotY(28)
    setZoom(1)
    setAutoSpin(true)
  }, [])

  // shared cube face geometry
  const D = 120 // half-depth in px

  return (
    <div className="relative w-full">
      <div
        className="preview-card relative overflow-hidden p-5 sm:p-7"
        aria-label="Interactive 3D preview of the Railroad.ai control unit"
      >
        {/* top toolbar */}
        <div className="mb-4 flex items-center justify-between">
          <span className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink-soft">
            <Box className="size-3.5 text-hotspot" />
            RX-1 Control Unit
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-canvas px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-ink-soft">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
            Live preview
          </span>
        </div>

        {/* stage */}
        <div
          ref={stageRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onWheel={onWheel}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          role="img"
          className={cn(
            "product-stage relative aspect-square w-full touch-none select-none overflow-hidden rounded-3xl",
            dragging ? "cursor-grabbing" : "cursor-grab"
          )}
          style={{ perspective: "1100px" }}
        >
          {/* grid floor */}
          <div className="grid-floor pointer-events-none absolute inset-x-0 bottom-0 h-1/2" />

          {/* contact shadow */}
          <div
            className="contact-shadow pointer-events-none absolute left-1/2 top-[64%] h-12 w-44 -translate-x-1/2"
            style={{ transform: `translateX(-50%) scale(${0.7 + zoom * 0.35})` }}
          />

          {/* the model rig */}
          <div
            className="absolute left-1/2 top-1/2"
            style={{
              transformStyle: "preserve-3d",
              transform: `translate(-50%,-50%) scale(${zoom}) rotateX(${rotX}deg) rotateY(${rotY}deg)`,
              transition: dragging ? "none" : "transform 0.45s cubic-bezier(.2,.7,.2,1)",
            }}
          >
            {/* front */}
            <Face transform={`translateZ(${D}px)`} bg={m.faceA} edge={m.edge}>
              <UnitFront accent={m.accent} />
            </Face>
            {/* back */}
            <Face transform={`rotateY(180deg) translateZ(${D}px)`} bg={m.faceB} edge={m.edge} />
            {/* right */}
            <Face transform={`rotateY(90deg) translateZ(${D}px)`} bg={m.faceB} edge={m.edge}>
              <Vents accent={m.accent} />
            </Face>
            {/* left */}
            <Face transform={`rotateY(-90deg) translateZ(${D}px)`} bg={m.faceB} edge={m.edge}>
              <Vents accent={m.accent} />
            </Face>
            {/* top */}
            <Face transform={`rotateX(90deg) translateZ(${D}px)`} bg={m.faceTop} edge={m.edge}>
              <UnitTop accent={m.accent} />
            </Face>
            {/* bottom */}
            <Face transform={`rotateX(-90deg) translateZ(${D}px)`} bg={m.faceB} edge={m.edge} />
          </div>

          {/* hotspots overlay (2D, anchored to stage) */}
          {HOTSPOTS.map((h) => (
            <div
              key={h.id}
              className="absolute z-20"
              style={{ left: `${h.x}%`, top: `${h.y}%` }}
            >
              <button
                type="button"
                onClick={() => setActiveSpot(activeSpot === h.id ? null : h.id)}
                aria-label={h.title}
                className="hotspot-ring grid size-6 cursor-pointer place-items-center rounded-full bg-hotspot text-[11px] font-bold text-white ring-2 ring-white"
              >
                +
              </button>
              {activeSpot === h.id && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="absolute left-8 top-0 w-52 rounded-xl border border-black/10 bg-white p-3 text-left shadow-pop"
                >
                  <p className="font-display text-sm font-semibold text-ink">
                    {h.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] leading-snug text-ink-soft">
                    {h.body}
                  </p>
                </motion.div>
              )}
            </div>
          ))}

          {/* drag hint */}
          {autoSpin && (
            <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-ink-soft backdrop-blur">
              <Hand className="size-3" /> Drag to spin
            </div>
          )}
        </div>

        {/* orbit controls */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <CtrlBtn label="Zoom in" onClick={() => setZoom((z) => Math.min(2, z + 0.2))}>
              <ZoomIn className="size-4" />
            </CtrlBtn>
            <CtrlBtn label="Zoom out" onClick={() => setZoom((z) => Math.max(0.5, z - 0.2))}>
              <ZoomOut className="size-4" />
            </CtrlBtn>
            <CtrlBtn label="Snap rotate 90°" onClick={snap}>
              <RotateCw className="size-4" />
            </CtrlBtn>
            <CtrlBtn label="Reset view" onClick={reset}>
              <Maximize2 className="size-4" />
            </CtrlBtn>
          </div>

          {/* material switcher */}
          <div className="flex items-center gap-2.5">
            <span className="hidden font-mono text-[10px] uppercase tracking-widest text-ink-soft sm:inline">
              Finish
            </span>
            {MATERIALS.map((mat, i) => (
              <button
                key={mat.id}
                type="button"
                onClick={() => setMaterial(i)}
                aria-label={`Switch finish to ${mat.label}`}
                aria-pressed={material === i}
                title={mat.label}
                className={cn(
                  "size-7 cursor-pointer rounded-full transition-all",
                  material === i
                    ? "ring-2 ring-hotspot ring-offset-2 ring-offset-white"
                    : "ring-1 ring-black/10 hover:scale-110"
                )}
                style={{ background: mat.swatch }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* floating spec chips */}
      <div className="pointer-events-none absolute -left-3 top-24 hidden lg:block">
        <SpecChip label="Latency" value="3.1 ms" />
      </div>
      <div className="pointer-events-none absolute -right-4 bottom-28 hidden lg:block">
        <SpecChip label="Uptime" value="99.998%" />
      </div>
    </div>
  )
}

function Face({
  transform,
  bg,
  edge,
  children,
}: {
  transform: string
  bg: string
  edge: string
  children?: React.ReactNode
}) {
  return (
    <div
      className="absolute left-1/2 top-1/2 grid place-items-center"
      style={{
        width: 240,
        height: 240,
        marginLeft: -120,
        marginTop: -120,
        transform,
        background: bg,
        border: `2px solid ${edge}`,
        borderRadius: 18,
        backfaceVisibility: "hidden",
        boxShadow: "inset 0 0 40px rgba(0,0,0,0.18)",
      }}
    >
      {children}
    </div>
  )
}

function UnitFront({ accent }: { accent: string }) {
  return (
    <div className="flex h-full w-full flex-col justify-between p-5">
      <div className="flex items-center justify-between">
        <div
          className="size-6 rounded-md"
          style={{ background: accent, boxShadow: `0 0 16px ${accent}` }}
        />
        <span className="font-mono text-[10px] tracking-[0.25em] text-white/70">
          RAILROAD.AI
        </span>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="h-2 rounded-full"
            style={{
              background: i % 5 === 0 ? accent : "rgba(255,255,255,0.18)",
            }}
          />
        ))}
      </div>
      <div className="flex items-end justify-between">
        <div className="space-y-1">
          <div className="h-1 w-16 rounded-full bg-white/25" />
          <div className="h-1 w-10 rounded-full bg-white/15" />
        </div>
        <div
          className="grid size-9 place-items-center rounded-full border-2"
          style={{ borderColor: accent }}
        >
          <span className="font-mono text-[9px] font-bold text-white">RX1</span>
        </div>
      </div>
    </div>
  )
}

function UnitTop({ accent }: { accent: string }) {
  return (
    <div className="grid h-full w-full place-items-center">
      <div
        className="size-20 rounded-full border-4"
        style={{
          borderColor: "rgba(255,255,255,0.25)",
          boxShadow: `0 0 30px ${accent}55`,
        }}
      >
        <div
          className="m-auto mt-4 size-12 rounded-full"
          style={{ background: `radial-gradient(circle at 40% 35%, #fff, ${accent})` }}
        />
      </div>
    </div>
  )
}

function Vents({ accent }: { accent: string }) {
  return (
    <div className="flex h-full w-full flex-col justify-center gap-2 px-8">
      {Array.from({ length: 7 }).map((_, i) => (
        <div
          key={i}
          className="h-2 rounded-full"
          style={{
            background:
              i === 3 ? accent : "rgba(255,255,255,0.12)",
          }}
        />
      ))}
    </div>
  )
}

function CtrlBtn({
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
      onClick={onClick}
      aria-label={label}
      title={label}
      className="grid size-9 cursor-pointer place-items-center rounded-xl bg-canvas text-ink shadow-[3px_3px_8px_#c9ccd2,-3px_-3px_8px_#ffffff] transition-all hover:text-hotspot active:shadow-[inset_2px_2px_6px_#c9ccd2,inset_-2px_-2px_6px_#ffffff]"
    >
      {children}
    </button>
  )
}

function SpecChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="spec-chip rounded-2xl px-4 py-3">
      <p className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">
        {label}
      </p>
      <p className="font-display text-lg font-bold text-ink">{value}</p>
    </div>
  )
}
