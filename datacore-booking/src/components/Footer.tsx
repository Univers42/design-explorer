import { Grid2x2 } from "lucide-react"
import { navLinks } from "@/data"

const cols = [
  { title: "Product", links: ["Features", "Showcase", "Pricing", "Changelog"] },
  { title: "Company", links: ["About", "Careers", "Blog", "Press"] },
  { title: "Resources", links: ["Docs", "API", "Status", "Support"] },
  { title: "Legal", links: ["Privacy", "Terms", "Security", "DPA"] },
]

export function Footer() {
  return (
    <footer className="border-t border-border/60 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <a href="#top" className="flex items-center gap-2.5 cursor-pointer">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground">
                <Grid2x2 className="h-5 w-5" />
              </span>
              <span className="font-sans text-lg font-extrabold tracking-tight">
                Datacore
              </span>
            </a>
            <p className="mt-4 max-w-xs font-body text-sm text-muted-foreground">
              The bento-grid booking platform. Schedule, get paid, and delight
              guests — all from one modular dashboard.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="rounded-lg border border-border bg-card px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground hover:border-border-strong cursor-pointer"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="font-sans text-sm font-bold tracking-tight">
                {c.title}
              </h4>
              <ul className="mt-3 flex flex-col gap-2">
                {c.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#top"
                      className="font-body text-sm text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 sm:flex-row">
          <p className="font-mono text-xs text-muted-foreground">
            © {new Date().getFullYear()} Datacore Labs. All rights reserved.
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            Built bento-first · v3.2
          </p>
        </div>
      </div>
    </footer>
  )
}
