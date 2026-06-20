import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { stats, showcase } from "@/data"
import { TrendingUp, Inbox } from "lucide-react"

const ease = [0.22, 1, 0.36, 1] as const

export function Showcase() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="showcase" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <span className="mono-label text-xs text-mint">// the dashboard</span>
            <h2 className="mt-3 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
              Your whole operation, one bento board
            </h2>
          </div>
          <p className="max-w-sm font-body text-muted-foreground">
            Resize, rearrange and pin the tiles that matter. The dashboard
            adapts to how you actually run things.
          </p>
        </div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
          className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-2"
        >
          {/* Big occupancy chart tile (2x2) */}
          <div className="bento bento-hover col-span-2 row-span-2 flex flex-col justify-between p-6 sm:p-7">
            <div className="tile-grid" />
            <div className="relative flex items-center justify-between">
              <div>
                <span className="mono-label text-[11px] text-muted-foreground">
                  occupancy
                </span>
                <p className="font-serif text-4xl leading-none sm:text-5xl">
                  92.4%
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-lg bg-mint/15 px-2.5 py-1 font-mono text-xs text-mint">
                <TrendingUp className="h-3.5 w-3.5" /> +6.1%
              </span>
            </div>
            {/* simple animated bar chart */}
            <div className="relative mt-6 flex h-32 items-end gap-2 sm:h-40">
              {[42, 58, 50, 71, 64, 88, 76, 92, 81, 96].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={inView ? { height: `${h}%` } : {}}
                  transition={{ duration: 0.7, delay: 0.2 + i * 0.05, ease }}
                  className="flex-1 rounded-md bg-gradient-to-t from-primary/40 to-primary"
                  style={{ minHeight: 6 }}
                />
              ))}
            </div>
          </div>

          {/* Small metric tiles */}
          {showcase.map((s) => {
            const Icon = s.icon
            return (
              <div
                key={s.label}
                className="bento bento-hover bento-2 col-span-1 row-span-1 flex flex-col justify-between p-5"
              >
                <Icon className="h-6 w-6 text-primary-soft" />
                <div>
                  <p className="font-sans text-xl font-extrabold tracking-tight">
                    {s.value}
                  </p>
                  <p className="font-body text-xs text-muted-foreground">
                    {s.label}
                  </p>
                </div>
              </div>
            )
          })}

          {/* Inbox accent tile */}
          <div className="bento bento-hover bento-accent col-span-1 row-span-1 flex flex-col justify-between p-5">
            <Inbox className="h-6 w-6 text-white" />
            <div>
              <p className="font-sans text-xl font-extrabold text-white">3 new</p>
              <p className="font-body text-xs text-white/85">guest messages</p>
            </div>
          </div>
        </motion.div>

        {/* Stat strip — mono numbers in tiles */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bento bento-hover flex flex-col gap-1 p-5 text-center sm:text-left"
            >
              <span className="font-mono text-2xl font-bold text-foreground sm:text-3xl">
                {s.value}
              </span>
              <span className="font-body text-xs text-muted-foreground">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
