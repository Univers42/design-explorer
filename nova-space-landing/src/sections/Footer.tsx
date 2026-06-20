import { ArrowUpRight } from "lucide-react"

const COLS = [
  {
    title: "Fleet",
    links: ["NOVA-1", "NOVA-9", "NOVA Heavy", "NOVA Deep"],
  },
  {
    title: "Programs",
    links: ["Rideshare", "Dedicated", "Crew", "Deep Space"],
  },
  {
    title: "Company",
    links: ["Our Story", "Careers", "Press", "Sustainability"],
  },
]

export function Footer() {
  return (
    <footer className="relative border-t border-nav-border">
      <div className="mx-auto w-full max-w-7xl px-6 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a
              href="#top"
              className="cursor-pointer font-display text-3xl font-bold tracking-[0.3em] text-foreground"
            >
              NOVA
            </a>
            <p className="mt-4 max-w-xs font-body text-sm leading-relaxed text-muted-foreground">
              NOVA Space Systems. Five decades of spaceflight, told one launch
              at a time. The story isn't finished — it's just getting to the
              good part.
            </p>
            <a
              href="#chapter-cta"
              className="group mt-6 inline-flex cursor-pointer items-center gap-2 font-body text-sm uppercase tracking-[0.2em] text-foreground"
            >
              Start your mission
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          {COLS.map((c) => (
            <div key={c.title}>
              <h4 className="mb-4 font-body text-xs uppercase tracking-[0.25em] text-muted-foreground">
                {c.title}
              </h4>
              <ul className="space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#fleet"
                      className="cursor-pointer font-body text-sm text-foreground/90 transition-colors hover:text-foreground"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-nav-border pt-6 md:flex-row md:items-center md:justify-between">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-muted-foreground">
            © {new Date().getFullYear()} NOVA Space Systems
          </p>
          <div className="flex gap-6 font-body text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <a href="#top" className="cursor-pointer hover:text-foreground">
              Privacy
            </a>
            <a href="#top" className="cursor-pointer hover:text-foreground">
              Terms
            </a>
            <a href="#top" className="cursor-pointer hover:text-foreground">
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
