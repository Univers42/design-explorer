import { Star } from "lucide-react"

const COLS = [
  { h: "Product", links: ["Features", "Integrations", "Pricing", "Changelog"] },
  { h: "Company", links: ["About", "Careers", "Blog", "Contact"] },
  { h: "Resources", links: ["Docs", "API", "Status", "Security"] },
]

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="border-t border-border bg-white px-6 py-14">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: "smooth" })
              }}
              className="group flex items-center gap-2"
            >
              <span className="pop grid size-8 place-items-center rounded-lg bg-primary text-white">
                <Star className="size-4 fill-white" />
              </span>
              <span className="text-lg font-semibold tracking-tight">
                Stellar.ai
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-500">
              The AI workspace that responds to your every move. Work smarter,
              move faster.
            </p>
          </div>

          {COLS.map((c) => (
            <div key={c.h}>
              <h4 className="font-mono-label text-[11px] text-zinc-400">
                {c.h}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <button
                      onClick={() => go("#features")}
                      className="ul-grow cursor-pointer text-sm text-zinc-600 transition-colors hover:text-foreground"
                    >
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-zinc-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Stellar.ai. All rights reserved.</p>
          <div className="flex gap-5">
            {["Privacy", "Terms", "Cookies"].map((l) => (
              <button
                key={l}
                onClick={() => go("#faq")}
                className="ul-grow cursor-pointer transition-colors hover:text-foreground"
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
