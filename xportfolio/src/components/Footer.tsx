import { ArrowUp } from "lucide-react"
import { FOOTER_LINKS } from "@/data"

export function Footer() {
  return (
    <footer className="bg-paper">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* giant wordmark band */}
        <div className="flex items-end justify-between border-b border-line py-12">
          <a href="#top" className="group flex items-baseline gap-2">
            <span className="swiss-display text-[clamp(3rem,12vw,9rem)] text-ink transition-colors group-hover:text-accent">
              Brandly
            </span>
            <span className="size-4 bg-accent" aria-hidden />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="mb-3 hidden size-12 shrink-0 items-center justify-center border border-ink text-ink transition-colors hover:bg-ink hover:text-paper sm:flex"
          >
            <ArrowUp className="size-5" />
          </a>
        </div>

        {/* link columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <p className="swiss-label mb-4 text-ink-mute">Brandly Studio</p>
            <p className="max-w-xs text-sm leading-relaxed text-ink-soft">
              An independent brand studio building identities that resonate, one
              grid at a time.
            </p>
          </div>
          {FOOTER_LINKS.map((col) => (
            <nav key={col.title}>
              <p className="swiss-label mb-4 text-accent">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#contact"
                      className="text-sm text-ink-soft transition-colors hover:text-accent"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* bottom rule */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-line py-7 sm:flex-row sm:items-center">
          <p className="swiss-label text-ink-mute">
            © 2026 Brandly — All rights reserved
          </p>
          <p className="swiss-label text-ink-mute">
            Composed on a 12-column Swiss grid
          </p>
        </div>
      </div>
    </footer>
  )
}
