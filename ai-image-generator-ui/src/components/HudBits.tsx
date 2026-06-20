import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

/* Tactical corner brackets that frame any container */
export function Corners({ className }: { className?: string }) {
  const base = "absolute h-3 w-3 border-cyan/70 pointer-events-none"
  return (
    <>
      <span className={cn(base, "left-0 top-0 border-l border-t", className)} />
      <span className={cn(base, "right-0 top-0 border-r border-t", className)} />
      <span className={cn(base, "bottom-0 left-0 border-b border-l", className)} />
      <span className={cn(base, "bottom-0 right-0 border-b border-r", className)} />
    </>
  )
}

/* Small uppercase eyebrow label with a blinking marker */
export function Eyebrow({
  children,
  className,
  marker = "cyan",
}: {
  children: ReactNode
  className?: string
  marker?: "cyan" | "alert" | "lime"
}) {
  const dot =
    marker === "alert"
      ? "bg-alert shadow-[0_0_8px_rgba(255,45,94,0.8)]"
      : marker === "lime"
      ? "bg-lime shadow-[0_0_8px_rgba(125,255,138,0.8)]"
      : "bg-cyan shadow-[0_0_8px_rgba(0,229,255,0.8)]"
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.32em] text-cyan",
        className
      )}
    >
      <span className={cn("inline-block h-1.5 w-1.5 animate-blip", dot)} />
      {children}
    </span>
  )
}

/* A labelled HUD panel with chamfered corners and bracket accents */
export function Panel({
  children,
  className,
  brackets = true,
}: {
  children: ReactNode
  className?: string
  brackets?: boolean
}) {
  return (
    <div className={cn("hud-panel chamfer relative", className)}>
      {brackets && <Corners />}
      {children}
    </div>
  )
}

/* Tiny readout: LABEL :: value */
export function Readout({
  label,
  value,
  accent = "cyan",
}: {
  label: string
  value: string
  accent?: "cyan" | "alert" | "lime" | "amber"
}) {
  const color =
    accent === "alert"
      ? "text-alert"
      : accent === "lime"
      ? "text-lime"
      : accent === "amber"
      ? "text-amber"
      : "text-cyan"
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-cyan/10 py-1.5 font-mono text-xs">
      <span className="text-faint uppercase tracking-[0.2em]">{label}</span>
      <span className={cn("font-semibold tabular-nums", color)}>{value}</span>
    </div>
  )
}
