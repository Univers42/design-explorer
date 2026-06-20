import { ArrowRight } from "lucide-react"
import { motion } from "motion/react"

const POSTS = [
  {
    cat: "Essay",
    title: "Designing in ink: why we print the brief",
    read: "6 min",
    excerpt:
      "Screens scroll. Paper stays. A note on building a slower studio that produces faster designers.",
  },
  {
    cat: "Field notes",
    title: "The case study as a published page",
    read: "4 min",
    excerpt:
      "Treat your portfolio like an editor would — structure, contrast, and one idea per spread.",
  },
  {
    cat: "Craft",
    title: "Contrast is a kindness",
    read: "5 min",
    excerpt:
      "High-contrast, monochrome interfaces aren't austere — they're respectful of attention.",
  },
]

export default function Journal() {
  return (
    <section id="journal" className="border-t border-ink bg-paper-2">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex items-end justify-between border-b border-ink pb-6">
          <div>
            <span className="label">The Journal</span>
            <h2 className="mt-2 font-display text-3xl font-medium sm:text-5xl">
              Notes from the studio
            </h2>
          </div>
        </div>

        <div className="mt-10 grid gap-px bg-ink md:grid-cols-3">
          {POSTS.map((p, i) => (
            <motion.a
              key={p.title}
              href="#journal"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group flex flex-col bg-paper p-7 sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="label">{p.cat}</span>
                <span className="font-mono text-[0.65rem] tracking-widest pencil">
                  {p.read}
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-medium leading-snug">
                <span className="pen-link">{p.title}</span>
              </h3>
              <p className="mt-3 grow font-body text-[0.95rem] leading-relaxed text-ink-2">
                {p.excerpt}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink">
                Read
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
