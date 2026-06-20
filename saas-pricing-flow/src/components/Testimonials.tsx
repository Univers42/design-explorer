import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { testimonials } from "@/data"
import { Quote, Star } from "./Icons"

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="proof" className="auth-bg scroll-mt-24 py-24">
      <div ref={ref} className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow mb-4">Customer evidence</span>
          <h2 className="text-[clamp(2rem,4.2vw,3rem)] font-600">
            Chosen after the security review
          </h2>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-[var(--color-muted)]">
            Verified accounts from teams in regulated industries who put Forma AI
            through procurement and stayed.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="flex flex-col rounded-2xl border border-[var(--color-line)] bg-[var(--color-card)] p-7 shadow-[var(--shadow-1)] transition-shadow hover:shadow-[var(--shadow-3)]"
            >
              <Quote className="text-[var(--color-line)]" />
              <div className="mt-3 mb-4 flex text-[var(--color-gold-bright)]">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} />
                ))}
              </div>
              <blockquote className="flex-1 font-[var(--font-display)] text-[1.12rem] italic leading-relaxed text-[var(--color-navy)]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-[var(--color-line-soft)] pt-5">
                <span className="grid h-12 w-12 flex-none place-items-center rounded-full bg-[var(--color-navy)] font-[var(--font-sans)] text-[0.95rem] font-600 text-white">
                  {t.initials}
                </span>
                <span>
                  <span className="block font-[var(--font-sans)] text-[0.95rem] font-600 text-[var(--color-navy)]">
                    {t.name}
                  </span>
                  <span className="block text-[0.85rem] text-[var(--color-muted)]">
                    {t.role}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
