import * as React from "react"
import { cn } from "@/lib/utils"

type Variant = "brass" | "leather" | "ghost"

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  asChildHref?: string
}

/**
 * A tactile, depressible control. Brass = primary metal plate that physically
 * sinks into the desk on :active; leather = dark tooled button; ghost = subtle.
 */
export function PressButton({
  variant = "brass",
  className,
  children,
  asChildHref,
  ...props
}: Props) {
  const base =
    "group relative inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 text-[15px] font-bold tracking-wide cursor-pointer select-none transition-all duration-300"

  const styles: Record<Variant, string> = {
    brass: "brass-plate font-display text-[17px] font-semibold tracking-normal",
    leather:
      "surface-leather text-parchment-100 emboss border border-black/40 hover:brightness-110 active:translate-y-1",
    ghost:
      "text-parchment-200 hover:text-brass-300 underline-offset-4 hover:underline",
  }

  const content = (
    <>
      {/* brass highlight sweep */}
      {variant === "brass" && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-2 top-0.5 h-1/3 rounded-t-lg bg-white/30 blur-[1px] opacity-70"
        />
      )}
      <span className="relative z-[2] inline-flex items-center gap-2.5">
        {children}
      </span>
    </>
  )

  if (asChildHref) {
    return (
      <a href={asChildHref} className={cn(base, styles[variant], className)}>
        {content}
      </a>
    )
  }

  return (
    <button className={cn(base, styles[variant], className)} {...props}>
      {content}
    </button>
  )
}
