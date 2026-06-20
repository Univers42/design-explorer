const cols = [
  {
    title: "Studio",
    links: ["Work", "Services", "Process", "Journal"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Press", "Contact"],
  },
  {
    title: "Social",
    links: ["Instagram", "Dribbble", "LinkedIn", "X / Twitter"],
  },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border py-16">
      <div className="aurora-ribbon absolute inset-x-0 top-0 h-px opacity-60" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <a
              href="#home"
              className="font-display text-3xl tracking-tight text-foreground"
            >
              Velorah<sup className="text-xs aurora-text">®</sup>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A creative digital agency for deep thinkers, bold creators and
              quiet rebels. Where dreams rise through the silence.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="mb-4 text-sm font-medium text-foreground">
                {c.title}
              </h4>
              <ul className="space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#reach"
                      className="text-sm text-muted-foreground transition-colors hover:text-aurora-cyan"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Velorah Studio. All rights reserved.</p>
          <p>
            Designed in the <span className="aurora-text">aurora</span>.
          </p>
        </div>
      </div>
    </footer>
  )
}
