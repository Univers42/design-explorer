const columns = [
  { title: "Studio", links: ["Work", "Capabilities", "A.R.I.A", "Pricing"] },
  { title: "Company", links: ["About", "Careers", "Journal", "Contact"] },
  { title: "Connect", links: ["Instagram", "Behance", "LinkedIn", "X / Twitter"] },
  { title: "Legal", links: ["Terms", "Privacy", "Licenses", "Cookies"] },
]

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-display text-xl font-bold tracking-tight">
                Mainframe<span className="neon-magenta">®</span>
              </span>
              <span aria-hidden className="text-cyan">
                ✳︎
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-foreground/55">
              A retro-futurist creative studio. Brands, film and interfaces that
              look like the future remembered you.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-mono text-sm uppercase tracking-wider text-foreground/80">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      className="text-sm text-foreground/55 transition-colors hover:text-cyan"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-8 text-sm text-foreground/50 sm:flex-row sm:items-center">
          <p className="font-mono">© 2026 Mainframe® — built to showcase UI/UX.</p>
          <p className="font-mono">Made with ui-ux-pro-max + shadcn/ui</p>
        </div>
      </div>
    </footer>
  )
}
