import { ArrowUpRight } from "lucide-react"
import { FadeUp } from "./FadeUp"

const PROJECTS = [
  {
    name: "Cinder",
    category: "Brand Identity / Motion",
    year: "2025",
    grad: "linear-gradient(135deg, #ff5e1a 0%, #7a1d05 100%)",
  },
  {
    name: "Pyre Labs",
    category: "Web Experience",
    year: "2025",
    grad: "linear-gradient(135deg, #ff9d2f 0%, #b3300a 100%)",
  },
  {
    name: "Obsidian Co.",
    category: "Art Direction",
    year: "2024",
    grad: "linear-gradient(135deg, #2a2a2a 0%, #ff5e1a 140%)",
  },
  {
    name: "Smoke Signal",
    category: "Identity / Film",
    year: "2024",
    grad: "linear-gradient(135deg, #ff5e1a 0%, #1a1a1a 100%)",
  },
]

export function Work() {
  return (
    <section id="work" className="relative bg-[#0b0b0b] py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <FadeUp className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-ember">
              Selected work
            </span>
            <h2 className="mt-4 text-4xl font-[900] uppercase leading-[0.95] tracking-tighter text-white md:text-6xl">
              Identities that refuse to be ignored.
            </h2>
          </div>
          <a
            href="#contact"
            className="group inline-flex w-fit cursor-pointer items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60"
          >
            Start your project
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </FadeUp>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <FadeUp key={p.name} delay={i * 0.08}>
              <a
                href="#contact"
                className="group relative block aspect-[4/3] cursor-pointer overflow-hidden rounded-sm border border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60"
              >
                <div
                  className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ background: p.grad }}
                />
                <div className="absolute inset-0 bg-black/30 mix-blend-multiply" />
                {/* big ghost numeral */}
                <span className="absolute -right-2 -top-8 select-none text-[12rem] font-[900] leading-none text-white/10">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="absolute inset-0 flex flex-col justify-end p-7">
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="text-3xl font-[900] uppercase tracking-tight text-white">
                        {p.name}
                      </h3>
                      <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">
                        {p.category} — {p.year}
                      </p>
                    </div>
                    <span className="flex size-10 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
                      <ArrowUpRight className="size-5" />
                    </span>
                  </div>
                </div>
              </a>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
