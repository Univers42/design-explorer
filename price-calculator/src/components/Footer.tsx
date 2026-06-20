import { navLinks } from "@/data"

const go = (href: string) =>
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        {/* big wordmark */}
        <div className="border-b border-paper/15 py-12 md:py-16">
          <div className="flex items-end justify-between gap-4">
            <span className="text-[18vw] leading-[0.8] font-bold tracking-[-0.05em] md:text-[12vw]">
              GRID
            </span>
            <span className="hidden h-3 w-3 bg-accent md:block" />
          </div>
        </div>

        {/* link columns */}
        <div className="grid grid-cols-2 gap-y-10 py-12 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <p className="kicker text-paper/50">GRID Studio</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/70">
              A deterministic pricing engine for premium websites. One number,
              fixed scope, shipped on a grid.
            </p>
          </div>

          <div>
            <p className="kicker text-paper/50">Navigate</p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => go(l.href)}
                    className="cursor-pointer text-sm text-paper/80 transition-colors hover:text-accent"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="kicker text-paper/50">Studio</p>
            <ul className="mt-4 space-y-2.5 text-sm text-paper/80">
              <li>
                <a
                  href="mailto:hello@grid.studio"
                  className="cursor-pointer transition-colors hover:text-accent"
                >
                  hello@grid.studio
                </a>
              </li>
              <li>Berlin, DE</li>
              <li>N 52.52° E 13.40°</li>
            </ul>
          </div>

          <div>
            <p className="kicker text-paper/50">Legal</p>
            <ul className="mt-4 space-y-2.5 text-sm text-paper/80">
              <li>
                <a href="#" className="cursor-pointer transition-colors hover:text-accent">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="cursor-pointer transition-colors hover:text-accent">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="cursor-pointer transition-colors hover:text-accent">
                  Imprint
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* baseline */}
        <div className="flex flex-col gap-3 border-t border-paper/15 py-6 font-mono text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} GRID Studio — All rights reserved.</span>
          <span>Built on a 12-column grid. No. 015 / 50.</span>
        </div>
      </div>
    </footer>
  )
}
