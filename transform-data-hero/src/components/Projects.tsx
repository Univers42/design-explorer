import { motion } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { PROJECTS } from "@/data"
import { SectionHead } from "./SectionHead"

export function Projects() {
  return (
    <section id="projects" className="snap-block relative scroll-mt-24 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          kicker="Projects"
          kickerColor="var(--color-sun)"
          title="Teams shipping on Datablock"
          sub="Real outcomes from teams who stopped waiting on the data team and started asking questions directly."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="block-card group flex flex-col gap-4 p-7 transition-transform duration-200 hover:-translate-y-1.5 hover:shadow-[14px_14px_0_0_var(--color-ink)]"
              style={{ background: p.color, color: p.fg }}
            >
              <div className="flex items-center justify-between">
                <span className="font-display rounded-md border-[3px] border-ink bg-white px-2.5 py-1 text-xs font-bold tracking-wide text-ink">
                  {p.tag}
                </span>
                <span className="grid h-9 w-9 place-items-center rounded-lg border-[3px] border-ink bg-white text-ink transition-transform duration-200 group-hover:rotate-12">
                  <ArrowUpRight className="h-5 w-5" strokeWidth={2.5} />
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight">{p.title}</h3>
              <p className="text-base font-medium leading-relaxed opacity-90">{p.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
