import { NAV_LINKS } from "@/data"

function go(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-hero-bg">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-16">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-xs">
            <div className="flex items-center gap-2">
              <span className="grid size-7 place-items-center border border-primary text-primary aberrate">
                <span className="size-2 bg-primary" />
              </span>
              <span className="rgb-split text-xl font-semibold tracking-tight text-foreground">
                SENTINEL
              </span>
            </div>
            <p className="mt-4 font-mono text-[13px] leading-relaxed text-muted-foreground">
              Autonomous AI security grids. Detect, decide, defend — deployed at
              the edge in days.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-10 gap-y-3">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className="cursor-pointer font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 font-mono text-[11px] uppercase tracking-widest text-muted-foreground sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Sentinel AI Systems</span>
          <span className="rgb-split text-foreground/70">
            Security, implemented correctly.
          </span>
        </div>
      </div>
    </footer>
  )
}
