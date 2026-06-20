import { motion } from "motion/react"

const FACULTY = [
  { initials: "AK", name: "Amara Kane", role: "Principal, Design Systems", was: "ex-Stripe" },
  { initials: "Rö", name: "Rune Östberg", role: "Head of Product Craft", was: "ex-Spotify" },
  { initials: "MJ", name: "Mei Jiang", role: "Director, Research", was: "ex-Figma" },
  { initials: "DV", name: "Diego Vargas", role: "Lead, Narrative & Crit", was: "ex-Airbnb" },
]

export default function Instructors() {
  return (
    <section id="instructors" className="border-t border-ink bg-paper-2">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="border-b border-ink pb-6">
          <span className="label">The Faculty</span>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-medium leading-tight sm:text-5xl">
            Taught by people who still ship.
          </h2>
        </div>

        <div className="mt-10 grid gap-px bg-ink sm:grid-cols-2 lg:grid-cols-4">
          {FACULTY.map((f, i) => (
            <motion.figure
              key={f.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group bg-paper p-6 sm:p-7"
            >
              {/* halftone portrait plate — engraving-like, no photos needed */}
              <div className="relative aspect-square w-full overflow-hidden border border-ink bg-paper-3">
                <div className="halftone absolute inset-0 opacity-60" />
                <div className="absolute inset-0 grid place-items-center">
                  <span className="font-display text-6xl font-semibold text-ink/70 transition-none group-hover:text-ink">
                    {f.initials}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 bg-ink px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-widest text-paper">
                  {f.was}
                </div>
              </div>
              <figcaption className="mt-4">
                <div className="font-display text-xl font-medium">{f.name}</div>
                <div className="label mt-1">{f.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
