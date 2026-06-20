import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { PROJECTS } from "@/data"
import { cn } from "@/lib/utils"

export function Projects() {
  const [active, setActive] = useState(0)
  const project = PROJECTS[active]

  return (
    <section id="projects" className="relative border-t border-white/10 py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <p className="mb-6 flex items-center gap-3 text-xs tracking-[0.4em] text-brass uppercase">
              <span className="h-px w-10 bg-brass/60" />
              Selected Works
            </p>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] text-balance text-bone">
              Projects, in section and shadow.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-bone/60">
              Hover or select a project to read its composition. Each is built on
              the same principle — depth disclosed in planes.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          {/* Index list */}
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {PROJECTS.map((p, i) => (
              <li key={p.id}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={cn(
                    "group flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left transition-colors focus-visible:outline-none",
                    active === i ? "text-bone" : "text-bone/45 hover:text-bone/80"
                  )}
                  aria-pressed={active === i}
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-display text-xs tracking-[0.3em] text-brass/70">
                      0{i + 1}
                    </span>
                    <span className="font-display text-2xl sm:text-3xl">
                      {p.name}
                    </span>
                  </span>
                  <span className="flex items-center gap-4">
                    <span className="hidden text-xs tracking-wide text-bone/40 sm:inline">
                      {p.place} · {p.year}
                    </span>
                    <ArrowUpRight
                      className={cn(
                        "size-5 shrink-0 transition-all duration-300",
                        active === i
                          ? "translate-x-0 text-brass opacity-100"
                          : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                      )}
                    />
                  </span>
                </button>
              </li>
            ))}
          </ul>

          {/* Preview panel */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "absolute inset-0 bg-gradient-to-br",
                  project.tone
                )}
              >
                {/* Layered architectural planes (inline SVG, self-contained) */}
                <svg
                  viewBox="0 0 400 300"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <defs>
                    <linearGradient id={`g-${project.id}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#c9a36b" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#c9a36b" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <rect width="400" height="300" fill={`url(#g-${project.id})`} />
                  <g stroke="#f5f0e6" strokeOpacity="0.14" strokeWidth="1" fill="none">
                    <path d="M40 250 L40 90 L150 50 L150 250 Z" />
                    <path d="M150 250 L150 80 L260 120 L260 250 Z" />
                    <path d="M260 250 L260 60 L360 100 L360 250 Z" />
                    <line x1="0" y1="250" x2="400" y2="250" />
                    <line x1="40" y1="90" x2="150" y2="50" stroke="#c9a36b" strokeOpacity="0.5" />
                    <line x1="260" y1="60" x2="360" y2="100" stroke="#c9a36b" strokeOpacity="0.5" />
                  </g>
                  <g fill="#c9a36b" fillOpacity="0.5">
                    <circle cx="195" cy="40" r="14" fillOpacity="0.85" />
                  </g>
                </svg>
                <div className="grain absolute inset-0" />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0e0c0a] via-[#0e0c0a]/70 to-transparent p-7 sm:p-9">
                  <div className="mb-3 flex flex-wrap items-center gap-3 text-xs tracking-[0.2em] text-brass uppercase">
                    <span>{project.kind}</span>
                    <span className="h-1 w-1 rounded-full bg-brass/50" />
                    <span>{project.place}</span>
                    <span className="h-1 w-1 rounded-full bg-brass/50" />
                    <span>{project.year}</span>
                  </div>
                  <h3 className="font-display text-3xl text-bone sm:text-4xl">
                    {project.name}
                  </h3>
                  <p className="mt-3 max-w-md leading-relaxed text-bone/70">
                    {project.blurb}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
