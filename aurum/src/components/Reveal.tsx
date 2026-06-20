import type { ReactNode, CSSProperties } from "react"
import { useReveal } from "@/hooks/useReveal"
import { cn } from "@/lib/utils"

type Props = {
  children: ReactNode
  className?: string
  delay?: number
  as?: "div" | "section" | "li"
}

/** Wrapper that fades + lifts its children into view on scroll. */
export function Reveal({ children, className, delay = 0, as = "div" }: Props) {
  const ref = useReveal<HTMLDivElement>()
  const Tag = as as "div"
  const style: CSSProperties | undefined =
    delay > 0 ? { transitionDelay: `${delay}ms` } : undefined

  return (
    <Tag ref={ref} className={cn("reveal", className)} style={style}>
      {children}
    </Tag>
  )
}
