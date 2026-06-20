import { Box, ArrowUp } from "lucide-react"
import { NAV_LINKS } from "@/data"

function go(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" })
}

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-stage-2">
      <div className="mx-auto max-w-[1400px] px-6 py-14 md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                go("#top")
              }}
              className="flex items-center gap-2 text-2xl font-bold uppercase tracking-wider text-ink"
            >
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-line-strong bg-panel">
                <Box className="h-4 w-4 text-silver-hi" strokeWidth={1.6} />
              </span>
              Jack
            </a>
            <p className="mt-4 max-w-xs font-light leading-relaxed text-ink-dim">
              3D creator crafting striking, spinnable products for the web and beyond.
            </p>
          </div>

          <nav className="flex flex-wrap gap-6">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className="text-sm uppercase tracking-wider text-ink-dim transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => go("#top")}
            className="flex w-fit cursor-pointer items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-xs uppercase tracking-wider text-ink transition-colors hover:border-silver-hi/60 hover:bg-panel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver-hi"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-ink-dim sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Jack — 3D Creator. All rights reserved.</p>
          <p className="uppercase tracking-wider">Drag · zoom · switch · ship</p>
        </div>
      </div>
    </footer>
  )
}
