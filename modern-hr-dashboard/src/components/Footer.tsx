import { Squish } from "./Squish"

const COLS = [
  { h: "Product", links: ["People", "Hiring", "Devices", "Salary", "Calendar"] },
  { h: "Company", links: ["About", "Careers", "Blog", "Press"] },
  { h: "Resources", links: ["Docs", "API", "Status", "Changelog"] },
  { h: "Legal", links: ["Privacy", "Terms", "Security", "DPA"] },
]

export function Footer() {
  return (
    <footer className="relative px-4 sm:px-6 pb-10 pt-8">
      <div className="mx-auto max-w-[1400px] clay rounded-[2.5rem] p-8 sm:p-12">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <a href="#top" className="inline-flex items-center gap-2 jelly-ink gloss rounded-full px-5 py-2.5 text-lg font-black">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-jelly text-ink text-xs font-black">
                T
              </span>
              Talvex
            </a>
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-ink-soft">
              The deformable HR command center. Squishy, springy, and seriously
              capable — HR your team will actually want to touch.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6 flex max-w-sm items-center gap-2 clay-inset rounded-full p-1.5"
            >
              <input
                type="email"
                required
                placeholder="you@company.com"
                aria-label="Email for updates"
                className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm font-semibold text-ink outline-none placeholder:text-mist"
              />
              <Squish type="submit" className="jelly gloss rounded-full px-5 py-2.5 text-sm font-extrabold text-ink">
                Join
              </Squish>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {COLS.map((c) => (
              <div key={c.h}>
                <h4 className="text-xs font-black uppercase tracking-wider text-mist">{c.h}</h4>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#top"
                        className="text-sm font-semibold text-ink-soft transition-colors hover:text-ink"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-mist/15 pt-6 text-sm text-mist sm:flex-row">
          <span>© {new Date().getFullYear()} Talvex Inc. Made to be touched.</span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-jelly animate-pulse" />
            All systems springy
          </span>
        </div>
      </div>
    </footer>
  )
}
