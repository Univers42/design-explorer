import * as React from "react"
import { useInView, useReducedMotion } from "motion/react"

type Stat = { value: number; suffix: string; prefix?: string; label: string }

const stats: Stat[] = [
  { value: 14000, suffix: "+", label: "Teams running on Orbio" },
  { value: 12, suffix: "", label: "Integrated apps, one login" },
  { value: 40, suffix: "%", label: "Average software spend saved" },
  { value: 99.99, suffix: "%", label: "Platform uptime SLA" },
]

function format(n: number) {
  if (n >= 1000) return Math.round(n).toLocaleString("en-US")
  if (Number.isInteger(n)) return String(n)
  return n.toFixed(2)
}

function Counter({ stat }: { stat: Stat }) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })
  const reduce = useReducedMotion()
  const [display, setDisplay] = React.useState(0)

  React.useEffect(() => {
    if (!inView) return
    if (reduce) {
      setDisplay(stat.value)
      return
    }
    const duration = 1400
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(stat.value * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduce, stat.value])

  return (
    <span ref={ref} className="tabular-nums">
      {stat.prefix}
      {format(display)}
      {stat.suffix}
    </span>
  )
}

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-primary py-16 text-primary-foreground sm:py-20">
      <div className="bg-dots pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                <Counter stat={s} />
              </p>
              <p className="mt-2 text-sm font-medium text-primary-foreground/70">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
