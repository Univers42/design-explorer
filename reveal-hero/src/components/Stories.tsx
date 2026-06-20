import { motion } from "motion/react"
import { Quote } from "lucide-react"
import { STORIES } from "@/data"

export default function Stories() {
  return (
    <section id="stories" className="relative px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="clay-soft inline-flex px-4 py-2 text-sm font-bold text-clay-violet">
            Real stories
          </span>
          <h2 className="mt-5 text-4xl text-clay-ink sm:text-5xl">
            People who finally saw the whole picture.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {STORIES.map((s, i) => (
            <motion.figure
              key={s.name}
              initial={{ opacity: 0, y: 28, rotate: i % 2 ? 1.5 : -1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.34, 1.56, 0.64, 1] }}
              className="clay flex flex-col p-7"
            >
              <Quote className="size-9" style={{ color: s.color }} />
              <blockquote className="mt-4 flex-1 text-[17px] font-semibold leading-relaxed text-clay-ink">
                {s.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className="clay-blob flex size-11 items-center justify-center font-display text-base font-black text-white"
                    style={{
                      background: `linear-gradient(160deg, ${s.color}, color-mix(in srgb, ${s.color} 55%, #1f1147))`,
                    }}
                  >
                    {s.name.charAt(0)}
                  </span>
                  <div>
                    <p className="font-bold text-clay-ink">{s.name}</p>
                    <p className="text-sm font-medium text-clay-muted">{s.role}</p>
                  </div>
                </div>
                <span
                  className="clay-soft px-3 py-1.5 text-xs font-extrabold"
                  style={{ color: s.color }}
                >
                  {s.metric}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
