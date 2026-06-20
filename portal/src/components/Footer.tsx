import { TerminalSquare } from "lucide-react"

const cols = [
  { title: "Platform", items: ["Catalog", "Golden paths", "Health", "Actions"] },
  { title: "Developers", items: ["Docs", "Plugin SDK", "API", "Changelog"] },
  { title: "Company", items: ["About", "Careers", "Blog", "Contact"] },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:px-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <a
              href="#top"
              data-magnetic
              className="flex w-fit items-center gap-2.5 font-mono text-base font-extrabold"
            >
              <span className="grid size-8 place-items-center rounded-lg bg-acid text-bg">
                <TerminalSquare className="size-4.5" strokeWidth={2.5} />
              </span>
              cursor<span className="text-acid">.dev</span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-muted">
              The developer portal platform where the cursor does the work.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="font-mono text-xs uppercase tracking-widest text-faint">
                {c.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {c.items.map((i) => (
                  <li key={i}>
                    <a
                      href="#top"
                      data-cursor="hover"
                      onClick={(e) => {
                        e.preventDefault()
                        window.scrollTo({ top: 0, behavior: "smooth" })
                      }}
                      className="text-sm text-muted transition-colors hover:text-acid"
                    >
                      {i}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row">
          <p className="font-mono text-xs text-faint">
            © {new Date().getFullYear()} cursor.dev — built with an interactive cursor.
          </p>
          <p className="font-mono text-xs text-faint">
            <span className="text-acid">●</span> all systems operational
          </p>
        </div>
      </div>
    </footer>
  )
}
