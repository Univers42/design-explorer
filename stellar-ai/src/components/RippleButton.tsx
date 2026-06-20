import { useState, type ReactNode, type MouseEvent } from "react"
import { cn } from "@/lib/utils"

type Ripple = { id: number; x: number; y: number; size: number }

/**
 * RippleButton — material-style click ripple emanating from the pointer.
 * A textbook micro-interaction: instant tactile acknowledgement of the press.
 */
export function RippleButton({
  children,
  onClick,
  className,
  type = "button",
}: {
  children: ReactNode
  onClick?: () => void
  className?: string
  type?: "button" | "submit"
}) {
  const [ripples, setRipples] = useState<Ripple[]>([])

  const spawn = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height) * 2
    const id = Date.now()
    setRipples((r) => [
      ...r,
      {
        id,
        size,
        x: e.clientX - rect.left - size / 2,
        y: e.clientY - rect.top - size / 2,
      },
    ])
    setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 600)
  }

  return (
    <button
      type={type}
      onClick={(e) => {
        spawn(e)
        onClick?.()
      }}
      className={cn(
        "press group relative inline-flex h-12 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-7 text-base font-medium text-white shadow-[0_1px_2px_rgba(0,0,0,0.2)] outline-none hover:bg-zinc-800 hover:shadow-[0_12px_28px_-10px_rgba(0,0,0,0.5)] focus-visible:ring-[3px] focus-visible:ring-ring/40",
        className
      )}
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          className="pointer-events-none absolute rounded-full bg-white/30"
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
            animation: "rippleExpand 0.6s ease-out forwards",
          }}
        />
      ))}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
      <style>{`@keyframes rippleExpand{from{transform:scale(0);opacity:.6}to{transform:scale(1);opacity:0}}`}</style>
    </button>
  )
}
