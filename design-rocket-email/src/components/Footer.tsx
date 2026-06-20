import { Stamp, AtSign, Send, Share2 } from "lucide-react"
import { NAV_LINKS } from "@/data"

const COLUMNS = [
  {
    title: "Workshop",
    links: ["Letterpress", "Automations", "Deliverability", "Analytics"],
  },
  {
    title: "Company",
    links: ["About", "The Forge Blog", "Careers", "Press kit"],
  },
  {
    title: "Resources",
    links: ["Docs", "API reference", "Templates", "Status"],
  },
]

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="px-3 pb-6 sm:px-5">
      <div className="mx-auto max-w-6xl">
        <div className="surface-wood tex-grain rounded-[28px] p-8 sm:p-12">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <div className="brass-plate inline-flex items-center gap-2.5 rounded-xl px-3 py-1.5">
                <Stamp className="h-5 w-5" strokeWidth={2.4} />
                <span className="font-display text-lg font-bold tracking-tight">
                  Postmark Forge
                </span>
              </div>
              <p className="mt-4 max-w-xs text-[14.5px] leading-relaxed text-parchment-200/75">
                The handcrafted email marketing studio. Compose, send and grow
                — with tools that feel like real instruments.
              </p>
              <div className="mt-5 flex gap-2.5">
                {[AtSign, Send, Share2].map((I, i) => (
                  <a
                    key={i}
                    href="#top"
                    aria-label="social link"
                    className="surface-leather flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-parchment-200 transition-colors hover:text-brass-300"
                  >
                    <I className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-brass-300 emboss">
                  {col.title}
                </h4>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {col.links.map((link) => {
                    const match = NAV_LINKS.find((n) =>
                      n.label.toLowerCase().includes(link.toLowerCase())
                    )
                    return (
                      <li key={link}>
                        <button
                          onClick={() => go(match?.href ?? "#top")}
                          className="cursor-pointer text-left text-[14.5px] text-parchment-200/75 transition-colors hover:text-brass-300"
                        >
                          {link}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-brass-700/30 pt-6 text-center sm:flex-row sm:text-left">
            <p className="font-mono text-xs uppercase tracking-wider text-parchment-300/60">
              © {new Date().getFullYear()} Postmark Forge · Forged with care
            </p>
            <div className="flex gap-5">
              {["Privacy", "Terms", "Cookies"].map((t) => (
                <a
                  key={t}
                  href="#top"
                  className="cursor-pointer text-xs text-parchment-300/60 transition-colors hover:text-brass-300"
                >
                  {t}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
