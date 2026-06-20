import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { features } from "@/data"
import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const

const accentMap: Record<string, string> = {
  primary: "bg-primary/15 text-primary-soft",
  mint: "bg-mint/15 text-mint",
  gold: "bg-gold/15 text-gold",
  sky: "bg-sky/15 text-sky",
  pink: "bg-pink/15 text-pink",
}

// Bento spans — deliberately asymmetric (varied 2x1 / 1x1 tiles).
const spans = [
  "sm:col-span-2",
  "sm:col-span-1",
  "sm:col-span-1",
  "sm:col-span-1",
  "sm:col-span-1",
  "sm:col-span-2",
]

export function Features() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="features" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="mono-label text-xs text-primary-soft">
            // the toolkit
          </span>
          <h2 className="mt-3 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
            Every booking tool, in its own box
          </h2>
          <p className="mt-4 font-body text-lg text-muted-foreground">
            No more tab-juggling. Calendar, payments, reminders and analytics
            sit side by side in one modular grid you can read at a glance.
          </p>
        </div>

        <div
          ref={ref}
          className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3"
        >
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <motion.article
                key={f.title}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.07, ease }}
                className={cn(
                  "bento bento-hover group flex flex-col gap-4 p-6 sm:p-7",
                  spans[i]
                )}
              >
                <div className="tile-grid" />
                <span
                  className={cn(
                    "relative grid h-12 w-12 place-items-center rounded-2xl transition-transform group-hover:scale-110",
                    accentMap[f.accent]
                  )}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <div className="relative">
                  <h3 className="font-sans text-xl font-bold tracking-tight">
                    {f.title}
                  </h3>
                  <p className="mt-2 font-body text-[15px] leading-relaxed text-muted-foreground">
                    {f.body}
                  </p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
