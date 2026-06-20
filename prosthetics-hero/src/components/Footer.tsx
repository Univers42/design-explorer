function Logo() {
  return (
    <svg width="16" height="16" viewBox="0 0 256 256" fill="none" aria-hidden>
      <path
        fill="currentColor"
        d="M 160 88 L 194 34 L 216 0 L 256 0 L 256 40 L 221.5 93.5 L 200 128 L 256 128 L 256 256 L 96 256 L 96 168 L 64.246 220 L 40 256 L 0 256 L 0 216 L 34 162 L 56 128 L 0 128 L 0 0 L 160 0 Z"
      />
    </svg>
  )
}

const GROUPS = [
  { title: "Product", links: ["Live console", "System", "Pipeline", "Plans"] },
  { title: "Company", links: ["Story", "Press", "Careers", "Contact"] },
  { title: "Support", links: ["Help center", "Warranty", "Status", "Privacy"] },
]

export function Footer() {
  return (
    <footer className="bg-card">
      <div className="mx-auto max-w-[1320px] px-3 py-8 sm:px-4">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-4">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-md bg-primary text-primary-foreground">
                <Logo />
              </span>
              <span className="text-[14px] font-semibold tracking-tight">
                Prosthetics<span className="text-primary">Hero</span>
              </span>
            </div>
            <p className="mt-2 max-w-xs text-[12px] text-muted-foreground">
              Simple, smart prosthetics made for people who keep fighting. Reclaim your movement now.
            </p>
            <div className="mt-3 flex items-center gap-1.5 rounded-md border bg-secondary px-2 py-1 w-fit">
              <span className="status-dot animate-pulse-dot" style={{ background: "var(--green)" }} />
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                all systems operational
              </span>
            </div>
          </div>

          {GROUPS.map((g) => (
            <div key={g.title} className="col-span-6 md:col-span-2 lg:col-span-2">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{g.title}</div>
              <ul className="mt-2 space-y-1.5">
                {g.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      className="cursor-pointer text-[12.5px] text-foreground/80 transition-colors hover:text-primary"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-12 md:col-span-2">
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Telemetry</div>
            <dl className="mt-2 space-y-1.5">
              {[
                ["Units online", "12,480"],
                ["Uptime", "99.98%"],
                ["Avg gait", "94.6"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-2">
                  <dt className="text-[11.5px] text-muted-foreground">{k}</dt>
                  <dd className="num text-[11.5px] tabular-nums font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-7 flex flex-col items-center justify-between gap-2 border-t pt-4 sm:flex-row">
          <span className="num text-[11px] tabular-nums text-muted-foreground">
            © {new Date().getFullYear()} Prosthetics Hero · build 13.50
          </span>
          <span className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            <a href="#top" className="cursor-pointer hover:text-foreground">Terms</a>
            <a href="#top" className="cursor-pointer hover:text-foreground">Privacy</a>
            <a href="#top" className="cursor-pointer hover:text-foreground">Security</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
