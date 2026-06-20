import { motion } from "motion/react"

const QUOTES = [
  {
    quote:
      "DesignPro rebuilt how I think. I stopped decorating screens and started designing decisions. Hired as a Senior PD eight weeks after the cohort.",
    name: "Priya N.",
    role: "Senior Product Designer",
  },
  {
    quote:
      "The critique culture is brutal in the best way. Every line of feedback was written down — I still re-read my crit notes before big reviews.",
    name: "Tomás L.",
    role: "Design Lead, Fintech",
  },
  {
    quote:
      "It reads like a journal you actually finish. Calm, contrasty, no noise. The portfolio press alone was worth the tuition.",
    name: "Sara E.",
    role: "Staff Designer",
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="border-t border-ink bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex items-end justify-between border-b-2 border-ink pb-6">
          <h2 className="font-display text-3xl font-medium sm:text-5xl">
            Letters from alumni
          </h2>
          <span className="label hidden sm:inline">8000+ launched</span>
        </div>

        <div className="mt-10 grid gap-px bg-ink lg:grid-cols-3">
          {QUOTES.map((q, i) => (
            <motion.blockquote
              key={q.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="flex flex-col justify-between bg-paper p-7 sm:p-9"
            >
              <p className="font-display text-xl leading-snug text-ink sm:text-2xl">
                <span className="text-stamp">“</span>
                {q.quote}
                <span className="text-stamp">”</span>
              </p>
              <footer className="mt-8 flex items-center gap-3 border-t border-rule pt-4">
                <span className="grid h-9 w-9 place-items-center rounded-full border border-ink font-mono text-xs">
                  {q.name.split(" ").map((s) => s[0]).join("")}
                </span>
                <div>
                  <div className="font-display font-medium">{q.name}</div>
                  <div className="label">{q.role}</div>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
