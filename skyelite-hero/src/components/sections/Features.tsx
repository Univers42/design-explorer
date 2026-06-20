import { motion } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { FEATURES } from "@/data"
import { SectionHeading } from "@/components/SectionHeading"

export function Features() {
  return (
    <section id="features" className="relative bg-canvas py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <SectionHeading
          eyebrow="Everything, on one platform"
          title={
            <>
              A full flight desk in your pocket —{" "}
              <span className="text-sky">six ways</span> we make private fly simple
            </>
          }
          subtitle="From the first quote to wheels-down, every part of the experience is engineered to remove friction and surprises."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.article
              key={f.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.07 }}
              className="feature-card group relative flex flex-col p-7"
            >
              <div className="flex items-center justify-between">
                <span className="icon-chip">
                  <f.icon className="h-6 w-6" />
                </span>
                <span className="rounded-full border border-sky/20 bg-sky-soft/60 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-wide text-sky">
                  {f.tag}
                </span>
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink">
                {f.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-soft">
                {f.body}
              </p>
              <div className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-sky opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                Learn more <ArrowUpRight className="h-4 w-4" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
