import { useRef } from "react"
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react"
import { Quote } from "lucide-react"
import { TESTIMONIALS } from "@/data"

export function Feedback() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const bandY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"])

  return (
    <section
      id="feedback"
      ref={ref}
      className="grain relative overflow-hidden bg-ink-3 py-24 md:py-36"
    >
      {/* Parallax purple band behind the quotes */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/4 h-64 opacity-30 blur-[100px]"
        style={{
          background:
            "linear-gradient(90deg, transparent, #5e0ed7 40%, #8b3bff 60%, transparent)",
          ...(reduce ? {} : { y: bandY }),
        }}
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 md:px-12">
        <div className="mb-16 text-center">
          <span className="eyebrow text-accent-soft">Feedback</span>
          <h2 className="display mt-4 text-4xl uppercase text-foreground sm:text-5xl md:text-6xl">
            Voices From The Story
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.name}
              className="flex h-full flex-col justify-between border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm md:p-10"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{
                duration: 0.7,
                delay: i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Quote className="text-accent" size={32} />
              <blockquote className="my-6 text-lg leading-relaxed text-foreground/90">
                “{t.quote}”
              </blockquote>
              <figcaption>
                <div className="display text-base uppercase text-foreground">
                  {t.name}
                </div>
                <div className="eyebrow mt-1 text-accent-soft">{t.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
