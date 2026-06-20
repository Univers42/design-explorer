import { type ReactNode } from "react"
import { cn } from "@/lib/utils"

/**
 * Staggered fade-up wrapper. Uses the spec's fade-up keyframe.
 * `delay` in seconds; element starts hidden (opacity-0) then animates in.
 */
export function FadeUp({
  children,
  delay = 0,
  className,
  as: As = "div",
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: keyof React.JSX.IntrinsicElements
}) {
  return (
    <As
      className={cn("opacity-0 animate-fade-up", className)}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </As>
  )
}
