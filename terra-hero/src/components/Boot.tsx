import * as React from "react"

const LINES = [
  "TERRA OS v3.14 — geo-spatial kernel",
  "[ ok ] mounting /dev/satellites ............ 7 online",
  "[ ok ] loading projection EPSG:4326 ........ done",
  "[ ok ] spinning up tile cache .............. 128 layers",
  "[ ok ] handshake with mesh peers ........... 12 nodes",
  "[ ok ] spatial index (R-tree) ready",
  "> launching terra interface_",
]

/**
 * Boot-sequence splash shown on first launch, then it dissolves.
 * Honors prefers-reduced-motion (skips straight through).
 */
export function Boot({ onDone }: { onDone: () => void }) {
  const [shown, setShown] = React.useState(0)
  const [leaving, setLeaving] = React.useState(false)

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      onDone()
      return
    }
    let i = 0
    const id = setInterval(() => {
      i++
      setShown(i)
      if (i >= LINES.length) {
        clearInterval(id)
        setTimeout(() => setLeaving(true), 420)
        setTimeout(onDone, 820)
      }
    }, 230)
    return () => clearInterval(id)
  }, [onDone])

  return (
    <div
      className={`fixed inset-0 z-[100] grid-bg flex items-center justify-center bg-background px-6 transition-opacity duration-500 ${
        leaving ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-xl font-mono text-sm">
        <pre className="mb-4 text-green glow leading-none text-[10px] sm:text-xs select-none">
{`  ████████╗███████╗██████╗ ██████╗  █████╗
  ╚══██╔══╝██╔════╝██╔══██╗██╔══██╗██╔══██╗
     ██║   █████╗  ██████╔╝██████╔╝███████║
     ██║   ██╔══╝  ██╔══██╗██╔══██╗██╔══██║
     ██║   ███████╗██║  ██║██║  ██║██║  ██║
     ╚═╝   ╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝`}
        </pre>
        {LINES.slice(0, shown).map((l, i) => (
          <div
            key={i}
            className={
              l.startsWith(">")
                ? "text-amber glow-amber"
                : "text-green-dim"
            }
          >
            {l}
          </div>
        ))}
        <span className="inline-block h-4 w-[0.6ch] bg-green animate-[blink_1s_step-end_infinite] align-middle" />
      </div>
    </div>
  )
}
