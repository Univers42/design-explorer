import { NAV_LINKS } from "@/data"

const COLUMNS = [
  {
    title: "Products",
    links: ["Wallets", "Identity", "Settlement", "SDK"],
  },
  {
    title: "Platform",
    links: ["Foundation", "Rails", "Ecosystem", "Status"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Press", "Contact"],
  },
]

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="border-t border-line bg-ink text-paper">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        {/* Big wordmark row */}
        <div className="grid grid-cols-12 gap-x-4 gap-y-12 py-14 md:py-20">
          <div className="col-span-12 lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center bg-paper text-ink">
                <span className="font-mono text-[16px] leading-none">✦</span>
              </span>
              <span className="font-display text-[18px] font-semibold tracking-tight">
                Digital Epoch
              </span>
            </div>
            <p className="mt-6 max-w-[36ch] text-[14px] leading-relaxed text-paper/60">
              The foundation of the new digital epoch — products, ecosystems and
              rails for a decentralized web.
            </p>
            <button
              onClick={() => go("#contact")}
              className="mt-8 cursor-pointer border border-paper/30 px-6 py-3 font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-paper transition-colors hover:bg-paper hover:text-ink"
            >
              Get in touch
            </button>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title} className="col-span-6 sm:col-span-4 lg:col-span-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/40">
                {col.title}
              </div>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <button
                      onClick={() => go("#contact")}
                      className="cursor-pointer text-[14px] text-paper/80 transition-colors hover:text-accent"
                    >
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-paper/15 py-7 sm:flex-row sm:items-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/50">
            © 2026 Digital Epoch — All rights reserved
          </span>
          <nav className="flex flex-wrap items-center gap-6">
            {NAV_LINKS.map((l) => (
              <button
                key={l.label}
                onClick={() => go(l.href)}
                className="cursor-pointer font-mono text-[11px] uppercase tracking-[0.14em] text-paper/60 transition-colors hover:text-accent"
              >
                {l.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
