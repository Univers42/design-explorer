import { motion } from "motion/react"
import { FEATURES } from "@/data"

export default function Features() {
  return (
    <section id="features" className="relative px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="clay-soft inline-flex px-4 py-2 text-sm font-bold text-clay-pink">
            What it surfaces
          </span>
          <h2 className="mt-5 text-4xl text-clay-ink sm:text-5xl">
            Six signals, squished into one soft band.
          </h2>
          <p className="mt-4 text-lg font-medium text-clay-muted">
            Reveal Hero doesn't bury you in charts. It surfaces only what moved,
            and what to do about it.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Icon = f.icon
            return (
              <motion.article
                key={f.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.34, 1.56, 0.64, 1] }}
                className="clay group p-7 transition-transform duration-300 hover:-translate-y-1.5"
              >
                <span
                  className="clay-blob mb-5 flex size-14 items-center justify-center text-white"
                  style={{ background: `linear-gradient(160deg, ${f.tint}, color-mix(in srgb, ${f.tint} 60%, #4c1d95))` }}
                >
                  <Icon className="size-7" />
                </span>
                <h3 className="text-xl font-extrabold text-clay-ink">{f.title}</h3>
                <p className="mt-2.5 text-[15px] font-medium leading-relaxed text-clay-muted">
                  {f.body}
                </p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
