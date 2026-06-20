import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/** Scroll-triggered fade-up reveal (Hero-Centric: smooth scroll reveal). */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  as?: React.ElementType
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={cn(shown && "fade-up", className)}
      style={shown ? { animationDelay: `${delay}ms` } : { opacity: 0 }}
    >
      {children}
    </Tag>
  )
}
