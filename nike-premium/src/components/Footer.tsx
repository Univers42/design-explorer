import { NAV_LINKS } from "@/data"

const COLS = [
  { title: "Shop", links: ["VOLT Core", "VOLT Race", "VOLT Elite", "Colorways", "Gift cards"] },
  { title: "Support", links: ["Sizing guide", "Returns", "Warranty", "Track order", "Contact"] },
  { title: "Company", links: ["Our story", "Sustainability", "Athletes", "Careers", "Press"] },
]

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#060607]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2 text-lg font-extrabold" aria-label="VOLT home">
              <span className="grid size-8 place-items-center rounded-md bg-volt text-[#08080a]">
                <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
                  <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
                </svg>
              </span>
              VOLT
            </a>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Performance footwear engineered to move. Carbon-plated propulsion,
              built with reclaimed materials.
            </p>
            <nav className="mt-6 flex flex-wrap gap-2" aria-label="Quick links">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-volt/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>

          {COLS.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-bold uppercase tracking-widest text-foreground">{c.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-volt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt rounded"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} VOLT Athletics. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt rounded">Privacy</a>
            <a href="#" className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt rounded">Terms</a>
            <a href="#" className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt rounded">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
