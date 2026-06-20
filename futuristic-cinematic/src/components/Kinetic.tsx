import * as React from "react"
import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

/* ---------------------------------------------------------------------------
 * SplitReveal — letter-by-letter (or word-by-word) kinetic reveal.
 * Splits a string and animates each unit with a stagger as it scrolls in.
 * ------------------------------------------------------------------------- */
export function SplitReveal({
  text,
  by = "char",
  className,
  delay = 0,
  stagger = 0.04,
  as = "span",
  once = true,
}: {
  text: string
  by?: "char" | "word"
  className?: string
  delay?: number
  stagger?: number
  as?: "span" | "h1" | "h2" | "h3" | "p"
  once?: boolean
}) {
  const reduce = useReducedMotion()
  const units = by === "char" ? Array.from(text) : text.split(" ")
  const Comp = motion[as] as typeof motion.span

  if (reduce) {
    const Static = as as React.ElementType
    return <Static className={className}>{text}</Static>
  }

  return (
    <Comp
      className={cn("inline-block", className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-12% 0px" }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      aria-label={text}
    >
      {units.map((u, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block whitespace-pre"
          variants={{
            hidden: { y: "0.9em", opacity: 0, rotateX: -65 },
            show: {
              y: 0,
              opacity: 1,
              rotateX: 0,
              transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] },
            },
          }}
          style={{ transformOrigin: "bottom" }}
        >
          {u === " " ? " " : u}
          {by === "word" ? " " : ""}
        </motion.span>
      ))}
    </Comp>
  )
}

/* ---------------------------------------------------------------------------
 * Scramble — text decodes from random glyphs to the final word (cinematic).
 * ------------------------------------------------------------------------- */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\<>[]{}*#%@".split("")

export function Scramble({
  text,
  className,
  duration = 1100,
  start = true,
}: {
  text: string
  className?: string
  duration?: number
  start?: boolean
}) {
  const reduce = useReducedMotion()
  const [out, setOut] = React.useState(reduce ? text : "")
  const frame = React.useRef(0)

  React.useEffect(() => {
    if (reduce || !start) {
      setOut(text)
      return
    }
    let raf = 0
    const t0 = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration)
      const reveal = Math.floor(p * text.length)
      let s = ""
      for (let i = 0; i < text.length; i++) {
        if (i < reveal || text[i] === " ") s += text[i]
        else s += GLYPHS[(frame.current + i) % GLYPHS.length]
      }
      frame.current++
      setOut(s)
      if (p < 1) raf = requestAnimationFrame(tick)
      else setOut(text)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [text, duration, reduce, start])

  return (
    <span className={cn("tabular-nums", className)} aria-label={text}>
      {out}
    </span>
  )
}

/* ---------------------------------------------------------------------------
 * Typewriter — cycles a list of phrases with a steps() caret (kinetic hero).
 * ------------------------------------------------------------------------- */
export function Typewriter({
  words,
  className,
}: {
  words: string[]
  className?: string
}) {
  const reduce = useReducedMotion()
  const [idx, setIdx] = React.useState(0)
  const [sub, setSub] = React.useState(0)
  const [del, setDel] = React.useState(false)

  React.useEffect(() => {
    if (reduce) return
    const word = words[idx % words.length]
    if (!del && sub === word.length) {
      const t = setTimeout(() => setDel(true), 1400)
      return () => clearTimeout(t)
    }
    if (del && sub === 0) {
      setDel(false)
      setIdx((i) => (i + 1) % words.length)
      return
    }
    const t = setTimeout(
      () => setSub((s) => s + (del ? -1 : 1)),
      del ? 45 : 85
    )
    return () => clearTimeout(t)
  }, [sub, del, idx, words, reduce])

  if (reduce) return <span className={className}>{words[0]}</span>

  return (
    <span className={cn("cursor-blink", className)}>
      {words[idx % words.length].slice(0, sub)}
    </span>
  )
}
