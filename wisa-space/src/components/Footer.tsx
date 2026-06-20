import { Orbit } from "lucide-react"
import { nav } from "@/data"

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="relative mx-auto max-w-6xl px-4 pb-10 pt-12 sm:px-6">
      <div className="glass glass-sheen rounded-[var(--radius-window)] px-6 py-10 sm:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-full bg-[var(--color-system-blue)] glow-blue">
                <Orbit className="size-5 text-white" />
              </span>
              <span className="font-display text-lg font-semibold tracking-tight text-[var(--color-ink)]">
                WISA
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-dim)]">
              The spatial operating system for space-tech teams. Fly your fleet
              from inside the data.
            </p>
          </div>

          <div className="flex flex-wrap gap-10">
            <nav className="flex flex-col gap-2.5">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-ink-faint)]">
                Navigate
              </span>
              {nav.map((n) => (
                <button
                  key={n.href}
                  onClick={() => go(n.href)}
                  className="cursor-pointer text-left text-sm text-[var(--color-ink-dim)] transition-colors hover:text-[var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)]"
                >
                  {n.label}
                </button>
              ))}
            </nav>
            <div className="flex flex-col gap-2.5">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-ink-faint)]">
                Company
              </span>
              {["About", "Careers", "Mission log", "Status"].map((l) => (
                <a
                  key={l}
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault()
                    go("#top")
                  }}
                  className="cursor-pointer text-sm text-[var(--color-ink-dim)] transition-colors hover:text-[var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)]"
                >
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="divider-glow my-8" />
        <div className="flex flex-col items-center justify-between gap-3 text-xs text-[var(--color-ink-faint)] sm:flex-row">
          <span>© {new Date().getFullYear()} WISA Spatial Systems. All systems nominal.</span>
          <span>Built for the next frontier.</span>
        </div>
      </div>
    </footer>
  )
}
