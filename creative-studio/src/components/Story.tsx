import { useRef } from "react"
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react"
import { CHAPTERS } from "@/data"

function Chapter({
  chapter,
  index,
}: {
  chapter: (typeof CHAPTERS)[number]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  // Layered depth: giant ghost number drifts opposite the foreground text.
  const ghostY = useTransform(scrollYProgress, [0, 1], ["28%", "-28%"])
  const ghostX = useTransform(
    scrollYProgress,
    [0, 1],
    [index % 2 ? "12%" : "-12%", index % 2 ? "-12%" : "12%"]
  )
  const textY = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"])

  return (
    <div
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden border-b border-white/5"
    >
      {/* Background depth layer — oversized ghost numeral */}
      <motion.span
        aria-hidden="true"
        className="display pointer-events-none absolute inset-0 flex select-none items-center justify-center text-[40vw] leading-none text-white/[0.035]"
        style={reduce ? undefined : { y: ghostY, x: ghostX }}
      >
        {chapter.no}
      </motion.span>

      {/* Mid layer — purple glow orb */}
      <motion.div
        aria-hidden="true"
        className="absolute h-[60vh] w-[60vh] rounded-full blur-[120px]"
        style={{
          background: "radial-gradient(circle, rgba(94,14,215,0.5), transparent 70%)",
          left: index % 2 ? "auto" : "-10%",
          right: index % 2 ? "-10%" : "auto",
          ...(reduce ? {} : { y: ghostY }),
        }}
      />

      {/* Foreground content */}
      <motion.div
        className="relative z-10 mx-auto w-full max-w-[1400px] px-5 sm:px-8 md:px-12"
        style={reduce ? undefined : { y: textY }}
      >
        <div
          className={
            index % 2
              ? "ml-auto max-w-2xl text-right"
              : "max-w-2xl text-left"
          }
        >
          <motion.span
            className="eyebrow text-accent-soft"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Chapter {chapter.no} — {chapter.kicker}
          </motion.span>
          <motion.h2
            className="display mt-5 text-4xl uppercase text-foreground sm:text-5xl md:text-7xl"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {chapter.title}
          </motion.h2>
          <motion.p
            className="mt-6 max-w-md text-base leading-relaxed text-foreground/70 md:text-lg"
            style={index % 2 ? { marginLeft: "auto" } : undefined}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            {chapter.body}
          </motion.p>
        </div>
      </motion.div>
    </div>
  )
}

export function Story() {
  return (
    <section id="story" className="relative bg-ink">
      {CHAPTERS.map((c, i) => (
        <Chapter key={c.no} chapter={c} index={i} />
      ))}
    </section>
  )
}
