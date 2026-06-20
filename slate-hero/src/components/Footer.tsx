import { Logo } from "./Logo"

const COLS = [
  { title: "Product", links: ["Our Approach", "Products", "Billing", "Changelog"] },
  { title: "Company", links: ["Story", "Careers", "Press", "Contact"] },
  { title: "Resources", links: ["Guide", "Docs", "Community", "Status"] },
]

export function Footer() {
  const scroll = (label: string) => {
    const map: Record<string, string> = {
      "Our Approach": "#approach",
      Products: "#products",
      Billing: "#billing",
      Story: "#story",
      Guide: "#resources",
      Contact: "#start",
    }
    const sel = map[label]
    if (sel) document.querySelector(sel)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="relative border-t border-white/5 bg-[#05070d] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <div className="flex items-center gap-2.5">
              <Logo size={22} className="text-white" />
              <span className="text-lg font-light tracking-tight text-white">Slate</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/45">
              The motion-driven workspace where your smartest ideas grow smoothly — and arrive sooner than ever.
            </p>
          </div>

          {COLS.map((c) => (
            <div key={c.title}>
              <h4 className="text-xs uppercase tracking-[0.2em] text-white/40">{c.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <button
                      type="button"
                      onClick={() => scroll(l)}
                      className="nav-link cursor-pointer text-sm text-white/60 transition-colors hover:text-white"
                    >
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 sm:flex-row">
          <p className="text-xs text-white/35">© {new Date().getFullYear()} Slate Labs. All rights reserved.</p>
          <p className="text-xs text-white/35">Built in motion. Respects prefers-reduced-motion.</p>
        </div>
      </div>
    </footer>
  )
}
