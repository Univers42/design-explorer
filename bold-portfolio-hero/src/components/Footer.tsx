import { ArrowUpRight } from "lucide-react"
import { nav } from "@/data"

const socials = ["Dribbble", "Behance", "Instagram", "LinkedIn"]

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="relative px-4 pb-10 pt-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="glass-strong iridescent-rim rounded-[2.5rem] p-8 sm:p-10">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.4em] text-white/80">
                // Available for work
              </p>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  go("#contact")
                }}
                className="group mt-3 inline-flex cursor-pointer items-center gap-3 font-display text-4xl uppercase leading-[0.9] text-white sm:text-6xl"
              >
                Let's create
                <span className="grid size-12 place-items-center rounded-full border border-white/70 transition-all duration-[420ms] group-hover:bg-white group-hover:text-[var(--hot)] sm:size-16">
                  <ArrowUpRight className="size-6 transition-transform duration-300 group-hover:rotate-45" />
                </span>
              </a>
            </div>

            <nav className="flex flex-wrap gap-x-8 gap-y-3">
              {nav.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={(e) => {
                    e.preventDefault()
                    go(n.href)
                  }}
                  className="cursor-pointer text-xs font-medium uppercase tracking-widest text-white/85 transition-opacity hover:opacity-70"
                >
                  {n.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-10 flex flex-col gap-4 border-t border-white/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs uppercase tracking-widest text-white/70">
              © {new Date().getFullYear()} Olivia Reyes — Designed in liquid glass
            </span>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {socials.map((s) => (
                <a
                  key={s}
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    go("#contact")
                  }}
                  className="cursor-pointer text-xs uppercase tracking-widest text-white/70 transition-opacity hover:opacity-100"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
