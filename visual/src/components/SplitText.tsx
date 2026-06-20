import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Letter-by-letter kinetic reveal. Each character animates up + un-rotates
 * with a staggered delay once visible (and on mount for the hero).
 */
export function SplitText({
  text,
  className,
  charClassName,
  baseDelay = 0,
  step = 0.04,
  immediate = false,
}: {
  text: string
  className?: string
  charClassName?: string
  baseDelay?: number
  step?: number
  immediate?: boolean
}) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const [go, setGo] = useState(immediate)

  useEffect(() => {
    if (immediate) return
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setGo(true)
            obs.unobserve(e.target)
          }
        })
      },
      { threshold: 0.3 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [immediate])

  const chars = Array.from(text)
  return (
    <span ref={ref} className={cn("inline-block", className)} aria-label={text}>
      {chars.map((c, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={cn("char", charClassName)}
          style={{
            animationDelay: `${baseDelay + i * step}s`,
            animationPlayState: go ? "running" : "paused",
          }}
        >
          {c === " " ? " " : c}
        </span>
      ))}
    </span>
  )
}
