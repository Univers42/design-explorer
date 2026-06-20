import { Zap } from "lucide-react"

const COLS = [
  {
    title: "Product",
    links: ["Features", "How it works", "Pricing", "Integrations", "Changelog"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Blog", "Press", "Contact"],
  },
  {
    title: "Resources",
    links: ["Docs", "API", "Templates", "Community", "Status"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "Security", "DPA", "SOC 2"],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid size-8 place-items-center rounded-lg bg-accent text-accent-foreground">
                <Zap className="size-4" fill="currentColor" />
              </span>
              <span className="text-lg font-extrabold tracking-tight">
                Power<span className="text-accent">AI</span>
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              The AI power tool for teams who ship. Automate the busywork, keep
              the wins.
            </p>
          </div>
          {COLS.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-bold tracking-tight">{c.title}</h4>
              <ul className="mt-3 space-y-2">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      onClick={(e) => {
                        e.preventDefault()
                        window.scrollTo({ top: 0, behavior: "smooth" })
                      }}
                      className="rounded text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40"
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
          <p>© {new Date().getFullYear()} Power AI, Inc. All rights reserved.</p>
          <p className="font-mono text-xs">Built for conversion. Shipped with Power AI.</p>
        </div>
      </div>
    </footer>
  )
}
