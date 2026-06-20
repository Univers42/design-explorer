import { Clapperboard } from "lucide-react"

const columns = [
  { title: "Product", links: ["Features", "Showcase", "Pricing", "Changelog"] },
  { title: "Company", links: ["About", "Careers", "Blog", "Contact"] },
  { title: "Resources", links: ["Docs", "API", "Templates", "Status"] },
  { title: "Legal", links: ["Terms", "Privacy", "Licenses", "Cookies"] },
]

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <div className="flex items-center gap-2 text-lg font-semibold tracking-tight">
              <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-pink to-blue text-white">
                <Clapperboard className="size-4" />
              </span>
              LUMINEX
            </div>
            <p className="mt-4 max-w-xs text-sm text-white/55">
              The generative video studio for modern teams. From prompt to
              premiere.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-white/55 transition-colors hover:text-white"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-8 text-sm text-white/55 sm:flex-row sm:items-center">
          <p>© 2026 Luminex. A demo built to showcase UI/UX.</p>
          <p>Made with the ui-ux-pro-max skill + shadcn/ui MCP</p>
        </div>
      </div>
    </footer>
  )
}
