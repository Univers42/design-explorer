import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"

/**
 * Scroll-linked text fill: words brighten as they scroll through the viewport
 * — a continuous, scroll-driven micro-interaction.
 */
const LINE =
  "Money should feel instant. Every tap, swipe and confirmation in Veloce answers the moment you touch it."

export function TextFill() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.35"],
  })
  const words = LINE.split(" ")

  return (
    <section className="bg-white px-6 py-28 md:px-12">
      <div ref={ref} className="mx-auto max-w-4xl">
        <p className="flex flex-wrap gap-x-3 gap-y-1 font-manrope text-3xl font-semibold leading-snug tracking-[-0.01em] md:text-5xl md:leading-[1.15]">
          {words.map((w, i) => {
            const start = i / words.length
            const end = start + 1 / words.length
            return <Word key={i} word={w} range={[start, end]} progress={scrollYProgress} />
          })}
        </p>
      </div>
    </section>
  )
}

function Word({
  word,
  range,
  progress,
}: {
  word: string
  range: [number, number]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  progress: any
}) {
  const opacity = useTransform(progress, range, [0.18, 1])
  return (
    <motion.span style={{ opacity }} className="text-[#00041f]">
      {word}
    </motion.span>
  )
}
