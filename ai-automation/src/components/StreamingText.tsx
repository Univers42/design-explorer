import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Streaming-text reveal — the signature AI-Native UI motion. Types out the
 * string character-by-character (token feel) once it scrolls into view, with a
 * blinking caret while it streams. Respects prefers-reduced-motion.
 */
export function StreamingText({
  text,
  speed = 18,
  startDelay = 200,
  className,
  caret = true,
}: {
  text: string
  speed?: number
  startDelay?: number
  className?: string
  caret?: boolean
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(0)
  const [started, setStarted] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          if (reduce) {
            setShown(text.length)
            setDone(true)
          } else {
            setStarted(true)
          }
          io.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [text])

  useEffect(() => {
    if (!started) return
    let i = 0
    let timer: number
    const tick = () => {
      i += 1
      setShown(i)
      if (i >= text.length) {
        setDone(true)
        return
      }
      timer = window.setTimeout(tick, speed)
    }
    const start = window.setTimeout(tick, startDelay)
    return () => {
      window.clearTimeout(start)
      window.clearTimeout(timer)
    }
  }, [started, text, speed, startDelay])

  return (
    <span
      ref={ref}
      className={cn(caret && !done && "stream-caret", className)}
    >
      {text.slice(0, shown)}
    </span>
  )
}
