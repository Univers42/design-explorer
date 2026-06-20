import { useEffect, useRef, useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"

/** Scroll-triggered reveal. Adds `.in` when the element enters the viewport. */
export function Reveal({
  children,
  className,
  as: As = "div",
  delay = 0,
  once = true,
}: {
  children: ReactNode
  className?: string
  as?: "div" | "section" | "li" | "span" | "h2" | "p"
  delay?: number
  once?: boolean
}) {
  const ref = useRef<HTMLElement | null>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true)
            if (once) obs.unobserve(e.target)
          } else if (!once) {
            setShown(false)
          }
        })
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [once])

  const Tag = As as any
  return (
    <Tag
      ref={ref}
      className={cn("reveal", shown && "in", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
