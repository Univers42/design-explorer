import { TerminalSquare } from "lucide-react"

const COLS = [
  {
    head: "product",
    links: ["features", "pricing", "changelog", "roadmap"],
  },
  {
    head: "developers",
    links: ["cli docs", "api reference", "tile spec", "status"],
  },
  {
    head: "company",
    links: ["about", "careers", "security", "contact"],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-green-dim bg-background">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div>
            <a href="#top" className="flex w-fit cursor-pointer items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center border border-green text-green glow">
                <TerminalSquare className="size-4" />
              </span>
              <span className="font-bold text-green">
                terra<span className="text-amber">_</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              <span className="text-green-dim"># </span>
              the geo-spatial map builder you drive from the command line.
            </p>
          </div>

          {COLS.map((c) => (
            <div key={c.head}>
              <h4 className="mb-3 text-xs uppercase tracking-widest text-green-dim">
                {c.head}/
              </h4>
              <ul className="space-y-2">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      className="cursor-pointer text-sm text-muted-foreground transition-colors hover:text-green"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* status bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-green-dim pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            <span className="text-green">●</span> all systems operational —
            terra © 2026
          </p>
          <p className="flex flex-wrap gap-4">
            <a href="#top" className="cursor-pointer hover:text-green">
              privacy
            </a>
            <a href="#top" className="cursor-pointer hover:text-green">
              terms
            </a>
            <span className="text-green-dim">
              built with{" "}
              <span className="inline-block h-3 w-[0.6ch] translate-y-0.5 bg-green animate-[blink_1s_step-end_infinite]" />
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}
