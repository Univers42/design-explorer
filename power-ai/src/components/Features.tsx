import { motion } from "motion/react"
import { FEATURES } from "@/data"

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          One workspace
        </span>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Everything you need to ship,
          <br className="hidden sm:block" /> nothing you don&apos;t.
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Replace a dozen point tools with one AI power tool built to move your
          conversion metrics.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => {
          const Icon = f.icon
          return (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
              className="group rounded-2xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:trust-shadow"
            >
              <div className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold tracking-tight">{f.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {f.body}
              </p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
