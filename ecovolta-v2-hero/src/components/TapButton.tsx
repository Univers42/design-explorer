import * as React from "react"
import { cn } from "@/lib/utils"

type Props = React.ComponentProps<"button"> & {
  /** emit a small ripple from the pointer on press (tactile feedback) */
  ripple?: boolean
  /** fire a tiny haptic buzz where supported (micro-interaction hallmark) */
  haptic?: boolean
}

/**
 * Button that adds the two cheapest, most universal micro-interactions:
 * a pointer-origin ripple and an optional 8ms haptic tick on press.
 * Visual press/hover comes from the .btn-* utility classes in index.css.
 */
export function TapButton({
  className,
  children,
  ripple = true,
  haptic = true,
  onPointerDown,
  ...props
}: Props) {
  const ref = React.useRef<HTMLButtonElement>(null)

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (haptic && typeof navigator !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(8)
      } catch {
        /* ignore */
      }
    }
    if (ripple && ref.current) {
      const el = ref.current
      const rect = el.getBoundingClientRect()
      const dot = document.createElement("span")
      const size = Math.max(rect.width, rect.height) * 1.8
      dot.className = "ripple-dot"
      dot.style.width = dot.style.height = `${size}px`
      dot.style.left = `${e.clientX - rect.left}px`
      dot.style.top = `${e.clientY - rect.top}px`
      el.appendChild(dot)
      window.setTimeout(() => dot.remove(), 560)
    }
    onPointerDown?.(e)
  }

  return (
    <button
      ref={ref}
      onPointerDown={handlePointerDown}
      className={cn("ripple cursor-pointer", className)}
      {...props}
    >
      {children}
    </button>
  )
}
