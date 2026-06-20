import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/Reveal"

type Project = {
  name: string
  category: string
  year: string
  gradient: string
}

const PROJECTS: Project[] = [
  {
    name: "Helios Capital",
    category: "Fintech · Brand site",
    year: "2026",
    gradient: "from-indigo-500/40 via-sky-400/20 to-transparent",
  },
  {
    name: "Atelier 9",
    category: "Fashion · E-commerce",
    year: "2026",
    gradient: "from-fuchsia-500/40 via-rose-400/20 to-transparent",
  },
  {
    name: "Northwind",
    category: "SaaS · Product launch",
    year: "2025",
    gradient: "from-emerald-400/40 via-teal-400/20 to-transparent",
  },
  {
    name: "Solène",
    category: "Beauty · Editorial",
    year: "2025",
    gradient: "from-amber-300/40 via-orange-400/20 to-transparent",
  },
]

export function Showcase({ onContact }: { onContact: () => void }) {
  return (
    <section id="work" className="relative bg-[#05070d] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-white/45">
                Selected work
              </p>
              <h2 className="max-w-2xl font-heading text-4xl text-white text-balance sm:text-6xl">
                Experiences with presence.
              </h2>
            </div>
            <button
              onClick={onContact}
              className="group inline-flex w-fit cursor-pointer items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              Commission a project
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  onContact()
                }}
                className="group block cursor-pointer"
              >
                <div className="liquid-glass relative aspect-[16/10] overflow-hidden rounded-3xl">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${p.gradient}`}
                  />
                  <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_120%,rgba(0,0,0,0.55),transparent)]" />
                  <div className="grain absolute inset-0" />
                  <div className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-white/10 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="size-5" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                    <div>
                      <h3 className="font-heading text-3xl text-white">
                        {p.name}
                      </h3>
                      <p className="mt-1 text-sm text-white/70">{p.category}</p>
                    </div>
                    <span className="text-sm text-white/50">{p.year}</span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
