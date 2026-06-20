import * as React from "react"
import { cn } from "@/lib/utils"

/* ── Typewriter hook ───────────────────────────────────────────── */
export function useTypewriter(text: string, speed = 28, startDelay = 0) {
  const [out, setOut] = React.useState("")
  const [done, setDone] = React.useState(false)

  React.useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      setOut(text)
      setDone(true)
      return
    }
    let i = 0
    let timer: ReturnType<typeof setTimeout>
    const start = setTimeout(function tick() {
      setOut(text.slice(0, i))
      if (i >= text.length) {
        setDone(true)
        return
      }
      i++
      timer = setTimeout(tick, speed)
    }, startDelay)
    return () => {
      clearTimeout(start)
      clearTimeout(timer)
    }
  }, [text, speed, startDelay])

  return { out, done }
}

/* ── Blinking block cursor ─────────────────────────────────────── */
export function Cursor({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("inline-block w-[0.6ch] bg-green animate-[blink_1s_step-end_infinite]", className)}
      style={{ height: "1em", transform: "translateY(0.12em)" }}
    />
  )
}

/* ── Prompt line: `terra@geo:~$ command` ───────────────────────── */
export function Prompt({
  cmd,
  children,
  className,
}: {
  cmd?: string
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("font-mono text-sm", className)}>
      <span className="text-green-dim">terra@geo</span>
      <span className="text-muted-foreground">:</span>
      <span className="text-amber">~</span>
      <span className="text-green">$ </span>
      {cmd ? <span className="text-foreground">{cmd}</span> : children}
    </div>
  )
}

/* ── ASCII-bordered panel (uses CSS .panel for the offset shadow) ─ */
export function AsciiPanel({
  title,
  children,
  className,
  tone = "green",
}: {
  title?: string
  children: React.ReactNode
  className?: string
  tone?: "green" | "amber"
}) {
  return (
    <div
      className={cn(
        "panel relative",
        tone === "amber" && "panel-amber",
        className
      )}
    >
      {title && (
        <div
          className={cn(
            "flex items-center gap-2 border-b px-3 py-2 text-xs uppercase tracking-widest",
            tone === "amber"
              ? "border-amber/40 text-amber"
              : "border-green-dim text-green-dim"
          )}
        >
          <span className="flex gap-1" aria-hidden>
            <span className="h-2 w-2 border border-current" />
            <span className="h-2 w-2 border border-current" />
            <span className="h-2 w-2 border border-current" />
          </span>
          <span className="truncate">{title}</span>
        </div>
      )}
      <div className="p-4">{children}</div>
    </div>
  )
}
