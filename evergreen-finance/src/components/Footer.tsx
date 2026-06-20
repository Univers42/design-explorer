import { Sprout, AtSign, Hash, Globe } from "lucide-react"
import { NAV_LINKS } from "@/data"

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="border-t-[3px] border-marker bg-paper-2 kraft-panel">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 font-display text-2xl font-extrabold text-marker">
              <span className="grid size-8 place-items-center border-[2.5px] border-marker bg-ink text-paper rot-2">
                <Sprout className="size-4" />
              </span>
              Evergreen
            </div>
            <p className="mt-3 font-hand text-xl text-clay">
              money, unfiltered — since today.
            </p>
            <p className="mt-2 font-mono-raw text-xs leading-relaxed text-pencil">
              Deposits held at FDIC-insured partner banks. Investing involves
              risk. Drawn by hand, served straight.
            </p>
          </div>

          <div className="flex flex-wrap gap-12">
            <nav className="flex flex-col gap-2">
              <p className="mb-1 font-mono-raw text-xs font-bold uppercase tracking-wider text-pencil/60">
                Jump to
              </p>
              {NAV_LINKS.map((l) => (
                <button
                  key={l.label}
                  onClick={() => go(l.href)}
                  className="text-left font-mono-raw text-sm text-marker hover:text-clay"
                >
                  {l.label}
                </button>
              ))}
            </nav>
            <div className="flex flex-col gap-2">
              <p className="mb-1 font-mono-raw text-xs font-bold uppercase tracking-wider text-pencil/60">
                Find us
              </p>
              <div className="flex gap-3">
                {[AtSign, Hash, Globe].map((Icon, i) => (
                  <a
                    key={i}
                    href="#top"
                    onClick={(e) => {
                      e.preventDefault()
                      go("#top")
                    }}
                    aria-label="social link"
                    className="press grid size-10 place-items-center border-[2.5px] border-marker bg-paper text-marker shadow-stamp hover:bg-highlight"
                  >
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t-2 border-dashed border-pencil/40 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono-raw text-xs text-pencil">
            © {new Date().getFullYear()} Evergreen Finance. All scribbles reserved.
          </p>
          <p className="font-mono-raw text-xs text-pencil">
            Built raw. No gloss applied.
          </p>
        </div>
      </div>
    </footer>
  )
}
