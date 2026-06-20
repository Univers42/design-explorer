import { NAV_LINKS } from "@/data"

export function Footer() {
  const go = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink">
      {/* Oversized signature wordmark */}
      <div className="overflow-hidden px-5 pt-16 sm:px-8 md:px-12">
        <span className="display block text-[18vw] uppercase leading-[0.8] text-white/5">
          Creative
        </span>
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-12 sm:px-8 md:grid-cols-3 md:px-12">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-accent">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            </span>
            <span className="eyebrow text-foreground">Creative&nbsp;Studio</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-foreground/60">
            Shaping bold visions into power for your tribe — one scroll-driven
            chapter at a time.
          </p>
        </div>

        <div>
          <span className="eyebrow text-foreground/50">Navigate</span>
          <ul className="mt-4 flex flex-col gap-3">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault()
                    go(l.href)
                  }}
                  className="cursor-pointer text-sm uppercase tracking-widest text-foreground/70 transition-colors hover:text-accent-soft"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <span className="eyebrow text-foreground/50">Studio</span>
          <p className="mt-4 text-sm text-foreground/70">hello@creativestudio.co</p>
          <p className="mt-1 text-sm text-foreground/70">Lisbon · Remote</p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              go("#contact")
            }}
            className="mt-4 inline-block cursor-pointer text-sm font-semibold uppercase tracking-widest text-accent-soft hover:text-white"
          >
            Start a project →
          </a>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-6 sm:px-8 md:px-12">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-2 text-xs uppercase tracking-widest text-foreground/40 sm:flex-row">
          <span>© {new Date().getFullYear()} Creative Studio</span>
          <span>Parallax Storytelling · Built with care</span>
        </div>
      </div>
    </footer>
  )
}
