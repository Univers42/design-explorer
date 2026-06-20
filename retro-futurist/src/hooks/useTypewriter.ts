import { useEffect, useState } from "react"

/**
 * Reveals `text` one character at a time after `startDelay`, at `speed` ms
 * per character. Respects prefers-reduced-motion by rendering the full string
 * immediately. Returns the visible substring and a `done` flag.
 */
export function useTypewriter(text: string, speed = 38, startDelay = 600) {
  const [out, setOut] = useState("")
  const [done, setDone] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (prefersReduced) {
      setOut(text)
      setDone(true)
      return
    }

    let i = 0
    let interval: ReturnType<typeof setInterval>
    const start = setTimeout(() => {
      interval = setInterval(() => {
        i += 1
        setOut(text.slice(0, i))
        if (i >= text.length) {
          clearInterval(interval)
          setDone(true)
        }
      }, speed)
    }, startDelay)

    return () => {
      clearTimeout(start)
      clearInterval(interval)
    }
  }, [text, speed, startDelay])

  return { out, done }
}
