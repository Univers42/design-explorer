import { motion } from "motion/react"
import { Waves, Sparkle, Map, Moon } from "lucide-react"
import { features } from "@/data"

const icons = [Waves, Sparkle, Map, Moon]

export default function Features() {
  return (
    <section id="features" className="relative px-4 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <span className="text-xs tracking-[0.25em] text-muted-foreground uppercase">
            Made of light and longing
          </span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
            Wonder, rendered in <span className="text-iri">liquid glass</span>
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => {
            const Icon = icons[i % icons.length]
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="iri-edge glass glass-sheen group relative overflow-hidden rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1.5"
              >
                <div
                  className="anim-morph absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-70"
                  style={{ background: f.tint }}
                />
                <span
                  className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-white/10"
                  style={{ boxShadow: `0 0 24px ${f.tint}55` }}
                >
                  <Icon className="h-5 w-5" style={{ color: f.tint }} />
                </span>
                <h3 className="font-serif text-2xl text-foreground">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {f.desc}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
