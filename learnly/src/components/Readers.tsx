import { useState } from "react"
import { ArrowRight, Quote, Star } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { Reveal } from "@/components/Reveal"
import { stories } from "@/data"

export function Readers() {
  const [i, setI] = useState(0)
  const story = stories[i]
  const next = () => setI((v) => (v + 1) % stories.length)

  return (
    <section id="readers" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="chapter-label text-primary">Reader letters</p>
          <h2 className="narrative-xl mt-4 text-[clamp(2rem,4.5vw,3.4rem)]">
            The chapters they{" "}
            <span className="italic text-primary">lived</span>.
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="relative mx-auto mt-14 max-w-3xl">
          <div className="ember-glow absolute -inset-6 -z-10 rounded-[3rem]" />
          <div className="relative overflow-hidden rounded-[2rem] border border-paper-edge bg-card p-8 shadow-[0_36px_80px_-50px_rgba(42,33,24,0.55)] sm:p-12">
            <Quote className="size-9 text-ember-deep" />

            <AnimatePresence mode="wait">
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="font-display mt-5 text-2xl leading-snug text-foreground sm:text-3xl">
                  {story.quote}
                </blockquote>
                <figcaption className="mt-8 flex flex-wrap items-center gap-4">
                  <span className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-ember-deep to-gold font-display text-base font-700 text-paper">
                    {story.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                  <div>
                    <p className="font-semibold text-foreground">{story.name}</p>
                    <p className="text-sm text-ink-soft">{story.role}</p>
                  </div>
                  <span className="ml-auto rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground">
                    {story.chapter}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <div className="mt-9 flex items-center justify-between">
              <div className="flex items-center gap-1 text-gold">
                {[...Array(5)].map((_, s) => (
                  <Star key={s} className="size-4 fill-gold" />
                ))}
              </div>
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  {stories.map((_, d) => (
                    <button
                      key={d}
                      aria-label={`Show reader letter ${d + 1}`}
                      onClick={() => setI(d)}
                      className={`h-2 cursor-pointer rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                        d === i ? "w-7 bg-primary" : "w-2 bg-paper-edge hover:bg-ink-soft/40"
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={next}
                  aria-label="Next reader letter"
                  className="group grid size-10 cursor-pointer place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_10px_24px_-12px_rgba(194,85,43,0.9)] transition-colors hover:bg-ember-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <ArrowRight className="size-4.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
