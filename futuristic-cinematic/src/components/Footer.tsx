import { NAV_LINKS } from "@/data"

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="relative overflow-hidden border-t border-white/10 pt-16 pb-10">
      {/* oversized kinetic wordmark */}
      <div className="pointer-events-none mb-10 select-none px-5 lg:px-8">
        <span className="block font-display text-[clamp(3rem,18vw,16rem)] leading-none font-bold tracking-tighter text-outline uppercase">
          AXENTRA
        </span>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-sm bg-cyan text-primary-foreground">
              <span className="font-display text-xs font-bold">A</span>
            </span>
            <span className="font-display text-sm font-bold tracking-[0.18em] uppercase">
              Axentra
            </span>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className="cursor-pointer font-mono text-xs tracking-wide text-muted-foreground uppercase transition-colors hover:text-cyan"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6">
          <p className="font-mono text-xs text-muted-foreground">
            © {new Date().getFullYear()} AXENTRA — Cinematic Motion Engine.
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            Built with kinetic type{" "}
            <span className="text-cyan">/</span> Made to move
          </p>
        </div>
      </div>
    </footer>
  )
}
