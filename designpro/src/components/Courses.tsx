import { ArrowUpRight } from "lucide-react"
import { motion } from "motion/react"

const COURSES = [
  {
    tag: "Foundations",
    title: "Product Thinking I",
    weeks: "4 weeks",
    desc: "Problem framing, jobs-to-be-done, and turning ambiguity into a sharp, defensible design brief.",
    topics: ["Discovery", "JTBD", "Brief-writing"],
  },
  {
    tag: "Craft",
    title: "Interface Systems",
    weeks: "5 weeks",
    desc: "Type, grid, contrast and components. Build a token-driven system you can defend pixel by pixel.",
    topics: ["Type & grid", "Design tokens", "Components"],
  },
  {
    tag: "Leadership",
    title: "Leading the Room",
    weeks: "4 weeks",
    desc: "Critique, narrative and influence. Present like the most trusted designer in any product meeting.",
    topics: ["Critique", "Storytelling", "Stakeholders"],
  },
  {
    tag: "Capstone",
    title: "Portfolio Press",
    weeks: "3 weeks",
    desc: "Three publish-ready case studies, edited like a magazine and ready for the table at any interview.",
    topics: ["Case studies", "Editing", "Hiring prep"],
  },
]

export default function Courses() {
  return (
    <section id="courses" className="border-t border-ink bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-col gap-2 border-b-2 border-ink pb-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-3xl font-medium sm:text-5xl">
            The Curriculum
          </h2>
          <span className="label">16 weeks · 4 imprints · 1 cohort</span>
        </div>

        <div className="mt-10 grid gap-px bg-ink sm:grid-cols-2">
          {COURSES.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group flex flex-col bg-paper p-7 sm:p-9"
            >
              <div className="flex items-center justify-between">
                <span className="label border border-ink px-2 py-0.5">{c.tag}</span>
                <span className="font-mono text-xs tracking-widest pencil">{c.weeks}</span>
              </div>
              <h3 className="mt-6 flex items-start justify-between font-display text-3xl font-medium leading-tight sm:text-4xl">
                {c.title}
                <ArrowUpRight className="mt-1 h-6 w-6 shrink-0 transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </h3>
              <p className="mt-3 max-w-md font-body text-[0.95rem] leading-relaxed text-ink-2">
                {c.desc}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {c.topics.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-rule px-3 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-pencil"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
