import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type RevealProps = {
  children: React.ReactNode
  className?: string
  /** entrance direction */
  from?: "up" | "down" | "left" | "right" | "none"
  delay?: number
  /** stop observing after first reveal */
  once?: boolean
  as?: "div" | "section" | "li" | "span"
}

/**
 * Scroll-triggered reveal — the core motion primitive of the
 * Storytelling-Driven style. Uses IntersectionObserver so each chapter
 * unfolds progressively as the reader scrolls into it. Honours
 * prefers-reduced-motion by skipping straight to the visible state.
 */
export function Reveal({
  children,
  className,
  from = "up",
  delay = 0,
  once = true,
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (reduce) {
      setShown(true)
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true)
            if (once) io.unobserve(e.target)
          } else if (!once) {
            setShown(false)
          }
        })
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [once])

  const hidden = cn(
    "opacity-0",
    from === "up" && "translate-y-10",
    from === "down" && "-translate-y-10",
    from === "left" && "translate-x-10",
    from === "right" && "-translate-x-10"
  )

  const Comp = as as React.ElementType

  return (
    <Comp
      ref={ref as React.Ref<HTMLElement>}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "transition-all duration-700 ease-out will-change-transform",
        shown ? "translate-x-0 translate-y-0 opacity-100" : hidden,
        className
      )}
    >
      {children}
    </Comp>
  )
}
