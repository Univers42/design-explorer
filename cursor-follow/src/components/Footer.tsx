import { NAV_LINKS } from "@/data"

export default function Footer() {
  return (
    <footer className="bg-paper">
      <div className="swiss-container py-14">
        <div className="swiss-grid items-start">
          <div className="col-span-12 md:col-span-5">
            <a href="#top" className="flex items-center gap-3">
              <span className="grid size-7 place-items-center bg-ink text-paper">
                <span className="block h-2 w-2 border border-paper" />
              </span>
              <span className="font-mono text-sm font-bold tracking-tight">
                cursor<span className="text-signal">/</span>follow
              </span>
            </a>
            <p className="mt-6 max-w-sm text-ink-2 leading-relaxed">
              A precision pointer-tracking engine, built on the international
              typographic grid. Motion with a mathematical rhythm.
            </p>
          </div>

          <nav className="col-span-6 md:col-span-3 md:col-start-7">
            <div className="mono-label text-ink-2 mb-4">Navigate</div>
            <ul className="space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm font-medium hover:text-signal transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-6 md:col-span-2 md:col-start-11">
            <div className="mono-label text-ink-2 mb-4">Resources</div>
            <ul className="space-y-3 text-sm font-medium">
              <li><a href="#engine" className="hover:text-signal transition-colors">Docs</a></li>
              <li><a href="#capabilities" className="hover:text-signal transition-colors">Examples</a></li>
              <li><a href="#contact" className="hover:text-signal transition-colors">Support</a></li>
            </ul>
          </div>
        </div>

        <div className="rule mt-12 pt-6 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <span className="mono-label text-ink-2">
            © {new Date().getFullYear()} Cursor Follow — Swiss Modernism 2.0
          </span>
          <span className="mono-label text-ink-2">
            DESIGNED ON A 12-COLUMN GRID · 8PX SCALE
          </span>
        </div>
      </div>
    </footer>
  )
}
