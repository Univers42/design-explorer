import { Logo } from "./Logo"
import { NAV_LINKS } from "@/data"

const COLUMNS = [
  { title: "Product", links: ["Telemetry", "Provisioning", "Autoscale", "Multi-Cloud Bay"] },
  { title: "Company", links: ["About", "Careers", "Press", "Contact"] },
  { title: "Resources", links: ["Docs", "Status", "Changelog", "Security"] },
]

export function Footer() {
  return (
    <footer className="relative px-4 pb-10 pt-10">
      <div className="mx-auto max-w-6xl">
        <div className="tex-brushed tex-noise sk-raised sk-gloss rounded-[2rem] border border-black/12 p-8 sm:p-10">
          <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
            <div>
              <Logo />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
                The control deck for enterprise infrastructure operations. Engineered to
                last, tuned to scale.
              </p>
              <div className="mt-5 flex items-center gap-2">
                <span className="sk-led size-2 rounded-full text-led bg-led animate-led-pulse" />
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted">
                  All systems operational
                </span>
              </div>
            </div>

            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-foreground/70">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#contact"
                        onClick={(e) => {
                          e.preventDefault()
                          document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
                        }}
                        className="cursor-pointer text-sm text-muted transition hover:text-foreground"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-black/10 pt-6 sm:flex-row">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.15em] text-muted">
              © 2026 NexaCore · Model NC-12
            </p>
            <nav className="flex flex-wrap items-center justify-center gap-4">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault()
                    document.querySelector(l.href)?.scrollIntoView({ behavior: "smooth" })
                  }}
                  className="cursor-pointer text-xs font-medium text-muted transition hover:text-foreground"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
