import * as React from "react"
import { cn } from "@/lib/utils"

type Variant = "solid" | "outline" | "ghost"

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
}

/**
 * Micro-interaction button: pointer ripple on press + spring pop.
 * Ripple is purely a tactile-feedback flourish.
 */
export function TactileButton({
  variant = "solid",
  className,
  children,
  onClick,
  ...props
}: Props) {
  function spawnRipple(e: React.MouseEvent<HTMLButtonElement>) {
    const btn = e.currentTarget
    const rect = btn.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height)
    const span = document.createElement("span")
    span.className = "ripple"
    span.style.width = span.style.height = `${size}px`
    span.style.left = `${e.clientX - rect.left - size / 2}px`
    span.style.top = `${e.clientY - rect.top - size / 2}px`
    btn.appendChild(span)
    span.addEventListener("animationend", () => span.remove())
  }

  const base =
    "pop ripple-host inline-flex items-center justify-center gap-2 rounded-[40px] font-inter font-medium text-base select-none"
  const variants: Record<Variant, string> = {
    solid:
      "bg-ink text-mist px-6 py-2.5 shadow-[0_8px_22px_-10px_rgba(0,4,31,0.6)] hover:shadow-[0_14px_30px_-10px_rgba(69,75,187,0.55)] text-[#eff4ff]",
    outline:
      "border border-[rgba(0,4,31,0.18)] text-ink px-6 py-2.5 hover:border-[rgba(0,4,31,0.4)] text-[#00041f]",
    ghost: "text-ink px-3 py-2 hover:opacity-70 text-[#00041f]",
  }

  return (
    <button
      className={cn(base, variants[variant], className)}
      onClick={(e) => {
        spawnRipple(e)
        onClick?.(e)
      }}
      {...props}
    >
      {children}
    </button>
  )
}
