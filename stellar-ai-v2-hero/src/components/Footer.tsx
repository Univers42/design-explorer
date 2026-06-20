import { NAV_LINKS } from "@/data"

function scrollTo(href: string) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
}

const COLS = [
  {
    title: "Product",
    links: ["Features", "Integrations", "Changelog", "Roadmap"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Blog", "Press"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "Security", "Status"],
  },
]

export function Footer() {
  return (
    <footer className="border-t-[3px] border-bau-ink bg-bau-ink px-4 py-14 text-bau-paper sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="relative flex size-8 items-center justify-center">
                <span className="absolute inset-0 bg-bau-red" />
                <span className="absolute right-0 top-0 size-4 rounded-full bg-bau-blue" />
                <span className="absolute bottom-0 left-0 size-0 border-b-[16px] border-l-[16px] border-b-bau-yellow border-l-transparent" />
              </span>
              <span className="font-display text-xl font-extrabold uppercase tracking-tight">
                Sync<span className="text-bau-red">.</span>AI
              </span>
            </div>
            <p className="mt-4 max-w-xs font-body text-sm text-bau-paper/70">
              One intelligent workspace. Geometric by design, functional by
              default. Work smarter, move faster.
            </p>
            <div className="mt-5 flex gap-2">
              {NAV_LINKS.map((l) => (
                <button
                  key={l.label}
                  onClick={() => scrollTo(l.href)}
                  className="cursor-pointer border-[2px] border-bau-paper/40 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest hover:border-bau-yellow hover:text-bau-yellow"
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-bau-yellow">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#top"
                      onClick={(e) => {
                        e.preventDefault()
                        scrollTo("#top")
                      }}
                      className="font-body text-sm text-bau-paper/75 transition-none hover:text-bau-paper hover:underline"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t-[2px] border-dashed border-bau-paper/30 pt-6 sm:flex-row">
          <p className="font-mono text-[11px] uppercase tracking-widest text-bau-paper/60">
            © 2026 Sync AI · Built like a Bauhaus poster
          </p>
          <div className="flex items-center gap-2">
            <span className="size-3 rounded-full bg-bau-red" />
            <span className="size-3 bg-bau-yellow" />
            <span className="size-0 border-b-[12px] border-l-[6px] border-r-[6px] border-b-bau-blue border-l-transparent border-r-transparent" />
          </div>
        </div>
      </div>
    </footer>
  )
}
