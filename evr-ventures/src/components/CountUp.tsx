import { useEffect, useRef, useState } from "react"
import { useInView } from "motion/react"

/**
 * Animated number count-up for trust metrics. Preserves any prefix/suffix
 * (e.g. "$2.4B", "3.1x", "+340%") while counting the numeric core.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })
  const [display, setDisplay] = useState(value)

  const match = value.match(/^([^0-9.]*)([\d.]+)(.*)$/)

  useEffect(() => {
    if (!inView || !match) return
    const prefix = match[1]
    const target = parseFloat(match[2])
    const suffix = match[3]
    const decimals = (match[2].split(".")[1] || "").length
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      setDisplay(value)
      return
    }
    const duration = 1400
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      const current = (target * eased).toFixed(decimals)
      setDisplay(`${prefix}${current}${suffix}`)
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, match])

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  )
}
