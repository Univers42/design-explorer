import { motion } from "motion/react"
import { FEATURES } from "@/data"
import { SectionHead } from "./SectionHead"

export function Features() {
  return (
    <section id="features" className="snap-block relative scroll-mt-24 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          kicker="Features"
          kickerColor="var(--color-pink)"
          title={
            <>
              Everything is a{" "}
              <span className="relative inline-block">
                <span className="relative z-10">block</span>
                <span className="absolute inset-x-[-4px] bottom-1 top-2 -z-0 -rotate-1 rounded bg-[var(--color-cyan)]" />
              </span>
            </>
          }
          sub="Six bold building blocks that turn raw rows into decisions — no SQL, no waiting, no spreadsheets."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.article
              key={f.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.07 }}
              className="block-card group flex flex-col gap-4 p-6 transition-transform duration-200 hover:-translate-y-1.5 hover:shadow-[14px_14px_0_0_var(--color-ink)]"
            >
              <span
                className="grid h-14 w-14 place-items-center rounded-xl border-[3px] border-ink shadow-[4px_4px_0_0_var(--color-ink)] transition-transform duration-200 group-hover:rotate-6"
                style={{ background: f.color, color: f.fg }}
              >
                <f.icon className="h-7 w-7" strokeWidth={2.5} />
              </span>
              <h3 className="font-display text-2xl font-bold tracking-tight">{f.title}</h3>
              <p className="text-base font-medium leading-relaxed text-ink/70">{f.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
