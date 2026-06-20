import { Leaf } from "lucide-react"

const columns = [
  { title: "Product", links: ["Features", "How it works", "Pricing", "Mobile app"] },
  { title: "Company", links: ["About", "Careers", "Blog", "Press"] },
  { title: "Resources", links: ["Help center", "Installers", "Status", "API"] },
  { title: "Legal", links: ["Terms", "Privacy", "Cookies", "Licenses"] },
]

export function Footer() {
  return (
    <footer className="border-t border-border px-5 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <div className="flex items-center gap-2 text-lg font-bold tracking-tight-custom">
              <span className="grid size-7 place-items-center rounded-full bg-primary text-white">
                <Leaf className="size-4" />
              </span>
              Naturecore
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Clean energy, made simple. Design, install and optimise solar-plus-
              storage from one platform.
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
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>© 2026 Naturecore. A demo built to showcase UI/UX.</p>
          <p>Made with the ui-ux-pro-max skill + shadcn/ui MCP</p>
        </div>
      </div>
    </footer>
  )
}
