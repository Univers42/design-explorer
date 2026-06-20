import { motion, useReducedMotion } from "motion/react"

import { Badge } from "@/components/ui/badge"
import { Reveal } from "@/components/Reveal"
import { modules } from "@/lib/data"

export function AppsGrid() {
  const reduce = useReducedMotion()
  return (
    <section id="apps" className="border-t border-border bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge variant="brand" className="mb-4">All-in-one</Badge>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            All your apps, one platform
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Every app shares the same data, design and login. Turn on what you need today and add
            more as you grow — no integrations to build or maintain.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {modules.map((m, i) => {
            const Icon = m.icon
            return (
              <motion.div
                key={m.name}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                whileHover={reduce ? undefined : { y: -6 }}
                className="group rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow duration-200 hover:border-accent/30 hover:shadow-[var(--shadow-lift)]"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand-soft text-brand-strong transition-colors duration-200 group-hover:bg-accent group-hover:text-white">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-foreground">{m.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{m.blurb}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
