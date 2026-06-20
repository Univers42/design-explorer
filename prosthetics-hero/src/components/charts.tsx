import { useEffect, useMemo, useRef, useState } from "react"
import { cn } from "@/lib/utils"

const COLOR: Record<string, string> = {
  blue: "var(--blue)",
  green: "var(--green)",
  amber: "var(--amber)",
  violet: "var(--violet)",
  red: "var(--red)",
  teal: "var(--teal)",
}

function reduced() {
  if (typeof window === "undefined") return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

/* ---------- Sparkline (KPI cards) ---------- */
export function Sparkline({
  data,
  accent = "blue",
  className,
  fill = true,
}: {
  data: number[]
  accent?: string
  className?: string
  fill?: boolean
}) {
  const w = 120
  const h = 34
  const c = COLOR[accent] ?? COLOR.blue
  const { line, area } = useMemo(() => {
    const min = Math.min(...data)
    const max = Math.max(...data)
    const span = max - min || 1
    const step = w / (data.length - 1)
    const pts = data.map((d, i) => {
      const x = i * step
      const y = h - 3 - ((d - min) / span) * (h - 6)
      return [x, y] as const
    })
    const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ")
    const area = `${line} L${w} ${h} L0 ${h} Z`
    return { line, area }
  }, [data])

  const gid = useMemo(() => `sg-${accent}-${Math.random().toString(36).slice(2, 7)}`, [accent])

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={cn("w-full", className)} preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={c} stopOpacity="0.28" />
          <stop offset="100%" stopColor={c} stopOpacity="0" />
        </linearGradient>
      </defs>
      {fill && <path d={area} fill={`url(#${gid})`} />}
      <path d={line} fill="none" stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ---------- Bullet chart (Performance vs Target) ---------- */
export function Bullet({
  label,
  value,
  target,
  max,
  unit,
}: {
  label: string
  value: number
  target: number
  max: number
  unit: string
}) {
  const pct = Math.min(100, (value / max) * 100)
  const tpct = Math.min(100, (target / max) * 100)
  const good = value >= target
  return (
    <div className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1">
      <span className="text-[11.5px] text-muted-foreground">{label}</span>
      <span className="num text-[12px] font-medium tabular-nums">
        {value}
        <span className="text-muted-foreground">{unit}</span>
      </span>
      <div className="relative col-span-2 h-3 overflow-hidden rounded-[3px] bg-secondary">
        {/* qualitative ranges */}
        <div className="absolute inset-y-0 left-0 w-[45%]" style={{ background: "rgba(220,38,38,0.10)" }} />
        <div className="absolute inset-y-0 left-[45%] w-[30%]" style={{ background: "rgba(217,119,6,0.12)" }} />
        <div className="absolute inset-y-0 left-[75%] right-0" style={{ background: "rgba(22,163,74,0.12)" }} />
        {/* performance bar */}
        <div
          className="absolute inset-y-[3px] left-0 rounded-[2px] transition-[width] duration-700"
          style={{ width: `${pct}%`, background: good ? "var(--green)" : "var(--amber)" }}
        />
        {/* target marker */}
        <div className="absolute inset-y-0 w-[2px] bg-foreground" style={{ left: `${tpct}%` }} />
      </div>
    </div>
  )
}

/* ---------- Radial gauge (single KPI vs target) ---------- */
export function Gauge({
  value,
  label,
  unit = "%",
}: {
  value: number
  label: string
  unit?: string
}) {
  const r = 46
  const circ = Math.PI * r // half circle
  const [shown, setShown] = useState(reduced() ? value : 0)
  useEffect(() => {
    if (reduced()) return
    const id = requestAnimationFrame(() => setShown(value))
    return () => cancelAnimationFrame(id)
  }, [value])
  const dash = (shown / 100) * circ
  const color = value >= 85 ? "var(--green)" : value >= 60 ? "var(--amber)" : "var(--red)"
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 120 70" className="w-[140px]" aria-hidden>
        <path d="M14 60 A46 46 0 0 1 106 60" fill="none" stroke="var(--secondary)" strokeWidth="9" strokeLinecap="round" />
        <path
          d="M14 60 A46 46 0 0 1 106 60"
          fill="none"
          stroke={color}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
          style={{ transition: "stroke-dasharray 1s cubic-bezier(.2,.8,.2,1)" }}
        />
      </svg>
      <div className="-mt-7 text-center">
        <div className="num text-[22px] font-semibold leading-none tabular-nums">
          {value}
          <span className="text-[12px] text-muted-foreground">{unit}</span>
        </div>
        <div className="mt-1 font-mono text-[9.5px] uppercase tracking-wider text-muted-foreground">{label}</div>
      </div>
    </div>
  )
}

/* ---------- Streaming-style gait line chart (animated draw) ---------- */
export function GaitChart({
  a,
  b,
  className,
}: {
  a: number[]
  b: number[]
  className?: string
}) {
  const ref = useRef<SVGSVGElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true)
          io.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const w = 320
  const h = 120
  const toPath = (d: number[]) => {
    const step = w / (d.length - 1)
    return d
      .map((v, i) => `${i ? "L" : "M"}${(i * step).toFixed(1)} ${(h - 8 - (v / 100) * (h - 16)).toFixed(1)}`)
      .join(" ")
  }
  const pa = toPath(a)
  const pb = toPath(b)
  const r = reduced()
  const drawStyle = (delay: number) =>
    r
      ? {}
      : {
          strokeDasharray: 1000,
          strokeDashoffset: on ? 0 : 1000,
          transition: `stroke-dashoffset 1.6s ease-out ${delay}s`,
        }

  return (
    <svg ref={ref} viewBox={`0 0 ${w} ${h}`} className={cn("w-full", className)} preserveAspectRatio="none" aria-hidden>
      {/* gridlines */}
      {[0.25, 0.5, 0.75].map((g) => (
        <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} stroke="var(--grid-line)" strokeWidth="1" />
      ))}
      <path d={pa} fill="none" stroke="var(--blue)" strokeWidth="2" strokeLinejoin="round" style={drawStyle(0)} />
      <path d={pb} fill="none" stroke="var(--green)" strokeWidth="2" strokeLinejoin="round" style={drawStyle(0.25)} />
    </svg>
  )
}

/* ---------- Heatmap cells (activity grid) ---------- */
export function Heatmap() {
  const cells = useMemo(
    () => Array.from({ length: 7 * 18 }, () => Math.random()),
    []
  )
  const shade = (v: number) => {
    if (v > 0.82) return "var(--blue)"
    if (v > 0.62) return "rgba(25,118,210,0.62)"
    if (v > 0.4) return "rgba(25,118,210,0.32)"
    if (v > 0.2) return "rgba(25,118,210,0.16)"
    return "var(--secondary)"
  }
  return (
    <div className="grid grid-flow-col grid-rows-7 gap-[3px]">
      {cells.map((v, i) => (
        <div
          key={i}
          className="aspect-square rounded-[2px]"
          style={{ background: shade(v) }}
          title={`activity ${(v * 100).toFixed(0)}%`}
        />
      ))}
    </div>
  )
}
