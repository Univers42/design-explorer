import { motion } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { SectionHead } from "@/components/SectionHead"
import { WORLDS } from "@/data"

function go(href: string) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
}

export function Worlds() {
  return (
    <section
      id="voyages"
      className="relative scroll-mt-24 bg-cream-deep px-4 py-24 sm:py-28"
    >
      <div id="worlds" className="absolute -top-24" aria-hidden="true" />
      <div className="mx-auto max-w-6xl">
        <SectionHead
          eyebrow="The chart"
          title="Three worlds, charted by hand"
          blurb="Each destination is plotted the old way — paper, ink and patience. Pick a horizon and we will draw the slow arc to reach it."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {WORLDS.map((w, i) => (
            <Reveal key={w.name} delay={i * 0.1}>
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft"
              >
                <div className={`relative h-44 bg-gradient-to-br ${w.hue} overflow-hidden`}>
                  <div className="breathe absolute -right-6 -top-6 size-32 rounded-organic bg-cream/25 blur-sm" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-cream">
                    <span className="rounded-full bg-bark/25 px-3 py-1 text-xs font-medium backdrop-blur-sm">
                      {w.tag}
                    </span>
                    <span className="font-serif text-lg">{w.distance}</span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-2xl text-bark">{w.name}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-bark-soft">{w.body}</p>
                  <button
                    type="button"
                    onClick={() => go("#fares")}
                    className="mt-5 inline-flex w-fit cursor-pointer items-center gap-1.5 text-sm font-semibold text-terracotta-deep transition-colors hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:rounded-md"
                  >
                    See the fare
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
