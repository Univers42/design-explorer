import * as React from "react"
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/Reveal"
import { testimonials } from "@/lib/data"
import { cn } from "@/lib/utils"

export function Testimonials() {
  const [index, setIndex] = React.useState(0)
  const [dir, setDir] = React.useState(1)
  const reduce = useReducedMotion()
  const count = testimonials.length

  const go = React.useCallback(
    (next: number) => {
      setDir(next > index || (index === count - 1 && next === 0) ? 1 : -1)
      setIndex((next + count) % count)
    },
    [index, count]
  )

  React.useEffect(() => {
    if (reduce) return
    const t = setInterval(() => {
      setDir(1)
      setIndex((i) => (i + 1) % count)
    }, 6000)
    return () => clearInterval(t)
  }, [count, reduce])

  const current = testimonials[index]

  return (
    <section className="border-t border-border bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <Badge variant="brand" className="mb-4">Customers</Badge>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Loved by teams that ship
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="relative mt-12">
          <div className="relative min-h-[260px] overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-sm sm:min-h-[230px] sm:p-12">
            <Quote className="absolute right-8 top-8 size-12 text-brand-soft" aria-hidden="true" />
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={index}
                custom={dir}
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <blockquote className="mt-4 text-xl font-medium leading-relaxed text-foreground sm:text-2xl">
                  “{current.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {current.initials}
                  </span>
                  <span>
                    <span className="block font-semibold text-foreground">{current.name}</span>
                    <span className="block text-sm text-muted-foreground">
                      {current.role}, {current.company}
                    </span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <Button
              variant="outline"
              size="icon"
              aria-label="Previous testimonial"
              onClick={() => go(index - 1)}
            >
              <ChevronLeft className="size-4" />
            </Button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to testimonial ${i + 1}`}
                  aria-current={i === index}
                  onClick={() => go(i)}
                  className={cn(
                    "h-2 rounded-full transition-all cursor-pointer",
                    i === index ? "w-6 bg-accent" : "w-2 bg-slate-300 hover:bg-slate-400"
                  )}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              aria-label="Next testimonial"
              onClick={() => go(index + 1)}
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
