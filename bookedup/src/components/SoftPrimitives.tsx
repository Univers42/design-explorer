import * as React from "react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

/* ----------------------------------------------------------------------------
   Soft UI Evolution primitives — deep, soft, dual-light shadows with a warm
   coral glow. Reusable across hero + sections.
---------------------------------------------------------------------------- */

/** Icon tile with an inner highlight + soft coral drop-glow underneath. */
export function DeepShadowIcon({
  Icon,
  className,
  iconClassName,
}: {
  Icon: LucideIcon
  className?: string
  iconClassName?: string
}) {
  return (
    <span className={cn("relative inline-flex", className)}>
      <span
        aria-hidden
        className="absolute inset-0 scale-90 translate-y-1.5 rounded-2xl bg-[#F25C40] opacity-60 blur-[18px]"
      />
      <span className="relative inline-flex rounded-2xl bg-[#F25C40] p-2 shadow-[0px_0px_5px_rgba(255,255,255,0.5)_inset,0px_8px_20px_rgba(242,92,64,0.35)]">
        <Icon className={cn("h-full w-full text-white", iconClassName)} />
      </span>
    </span>
  )
}

/** Dark pill button with a soft shadow that grows on hover. */
export function DeepShadowButton({
  children,
  className,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <span className="group relative inline-flex">
      <span
        aria-hidden
        className="absolute inset-0 rounded-full bg-[#212121] opacity-40 blur-[25px] transition-transform duration-300 ease-out group-hover:scale-110 group-hover:translate-y-1"
      />
      <button
        {...props}
        className={cn(
          "relative inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#202020] px-7 py-3.5 text-sm font-semibold text-white transition-transform duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0",
          "shadow-[0px_0px_4px_rgba(255,255,255,0.25)_inset,0px_6px_19px_rgba(0,0,0,0.25)]",
          className,
        )}
      >
        {children}
      </button>
    </span>
  )
}

/** Coral "accent" pill button (Soft UI extruded look). */
export function SoftAccentButton({
  children,
  className,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      {...props}
      className={cn(
        "accent-raised inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-transform duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0",
        className,
      )}
    >
      {children}
    </button>
  )
}

const SIZES = {
  sm: "h-9 w-9",
  md: "h-12 w-12",
  lg: "h-16 w-16",
} as const

/** Avatar stacked on a soft drop shadow; optional warm glow. */
export function DeepShadowAvatar({
  src,
  alt = "",
  size = "md",
  hasGlow = false,
  className,
}: {
  src: string
  alt?: string
  size?: keyof typeof SIZES
  hasGlow?: boolean
  className?: string
}) {
  return (
    <span className={cn("relative inline-flex", SIZES[size], className)}>
      <span
        aria-hidden
        className={cn(
          "absolute inset-x-1 bottom-0 top-1.5 rounded-full",
          hasGlow
            ? "bg-[#F25C40] opacity-60 blur-[18px]"
            : "bg-black opacity-20 blur-[12px]",
        )}
      />
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="relative h-full w-full rounded-full object-cover ring-2 ring-white/80"
      />
    </span>
  )
}

/** Small avatar with a soft bottom backdrop. */
export function AvatarWithShadow({
  src,
  alt = "",
  className,
}: {
  src: string
  alt?: string
  className?: string
}) {
  return (
    <span className={cn("relative inline-flex h-9 w-9", className)}>
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-2.5 rounded-full bg-black opacity-25 blur-[10px]"
      />
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="relative h-full w-full rounded-full object-cover ring-2 ring-white/80"
      />
    </span>
  )
}
