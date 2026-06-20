import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Lightweight scroll parallax used to layer the narrative backgrounds.
 * `speed` < 0 moves opposite to scroll (deeper/slower); a positive value
 * drifts with it. Disabled under prefers-reduced-motion.
 */
export function Parallax({
  children,
  speed = -0.2,
  className,
}: {
  children: React.ReactNode
  speed?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [y, setY] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (reduce) return

    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect()
        const center = rect.top + rect.height / 2 - window.innerHeight / 2
        setY(center * speed)
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [speed])

  return (
    <div
      ref={ref}
      className={cn("will-change-transform", className)}
      style={{ transform: `translate3d(0, ${y}px, 0)` }}
    >
      {children}
    </div>
  )
}
