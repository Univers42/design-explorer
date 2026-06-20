import { ArrowUpRight } from "lucide-react"

const COLS = [
  {
    title: "Product",
    links: ["Preview", "Features", "Configure", "Digital twin"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Press", "Contact"],
  },
  {
    title: "Resources",
    links: ["Safety certs", "Docs", "Status", "Changelog"],
  },
]

export function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 lg:px-10">
      <div className="preview-card grid-floor relative overflow-hidden p-8 sm:p-12">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2 font-display text-xl font-bold text-ink">
              <span className="grid size-8 place-items-center rounded-lg bg-ink text-white">
                <span className="font-mono text-sm font-bold">R</span>
              </span>
              Railroad<span className="text-hotspot">.ai</span>
            </div>
            <p className="mt-4 max-w-xs font-display text-sm leading-relaxed text-ink-soft">
              Autonomous control units for modern rail — engineered to be
              inspected, spun, and trusted from every angle.
            </p>
            <a
              href="#configure"
              onClick={(e) => {
                e.preventDefault()
                document
                  .querySelector("#configure")
                  ?.scrollIntoView({ behavior: "smooth" })
              }}
              className="mt-6 inline-flex cursor-pointer items-center gap-1 rounded-full bg-ink px-5 py-2.5 font-display text-sm font-semibold text-white shadow-[0_10px_22px_-10px_rgba(20,28,45,0.8)] transition-transform hover:scale-[1.03]"
            >
              Request a unit <ArrowUpRight className="size-4" />
            </a>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#preview"
                      onClick={(e) => {
                        e.preventDefault()
                        document
                          .querySelector("#preview")
                          ?.scrollIntoView({ behavior: "smooth" })
                      }}
                      className="cursor-pointer font-display text-sm text-ink transition-colors hover:text-hotspot"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-black/10 pt-6 sm:flex-row">
          <p className="font-mono text-[11px] text-ink-soft">
            © {new Date().getFullYear()} Railroad.ai — all systems nominal.
          </p>
          <div className="flex items-center gap-5 font-mono text-[11px] text-ink-soft">
            <a href="#preview" onClick={(e) => e.preventDefault()} className="cursor-pointer hover:text-ink">
              Privacy
            </a>
            <a href="#preview" onClick={(e) => e.preventDefault()} className="cursor-pointer hover:text-ink">
              Terms
            </a>
            <a href="#preview" onClick={(e) => e.preventDefault()} className="cursor-pointer hover:text-ink">
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
