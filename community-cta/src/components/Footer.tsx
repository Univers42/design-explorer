import { Orbit, Globe, Rss, Send } from "lucide-react"

const COLS = [
  { h: "Product", links: ["Briefing", "Live sessions", "The vault", "Member intros"] },
  { h: "Company", links: ["About", "Manifesto", "Careers", "Press kit"] },
  { h: "Resources", links: ["Past issues", "Forum", "Contact", "Status"] },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">
                <Orbit className="size-5" />
              </span>
              <span className="text-lg font-extrabold tracking-hero">Orbit</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              The community for people who build the future — one signal-rich
              issue and a room of peers, every single week.
            </p>
            <div className="mt-5 flex gap-2">
              {[Globe, Rss, Send].map((Icon, i) => (
                <a
                  key={i}
                  href="#social"
                  aria-label="Social link"
                  className="grid size-10 place-items-center rounded-xl border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.h}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground">
                {col.h}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Orbit Community. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-primary">Privacy</a>
            <a href="#" className="transition-colors hover:text-primary">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
