import { Sparkles } from "lucide-react"
import { navLinks } from "@/data"

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="relative border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl btn-aurora">
                <Sparkles className="size-4.5 text-[#07041a]" strokeWidth={2.4} />
              </span>
              <span className="text-xl font-bold tracking-tight">Neuralyn</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              The neural AI analytics platform for teams who want their data to
              read like a story — one clear, glowing overview.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <FooterCol
              title="Product"
              links={navLinks.map((l) => l.label)}
              onClick={(label) => {
                const found = navLinks.find((l) => l.label === label)
                if (found) go(found.href)
              }}
            />
            <FooterCol
              title="Company"
              links={["About", "Careers", "Blog", "Security"]}
              onClick={() => go("#contact")}
            />
            <FooterCol
              title="Legal"
              links={["Privacy", "Terms", "SOC 2", "DPA"]}
              onClick={() => go("#contact")}
            />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Neuralyn, Inc. All rights reserved.</p>
          <p className="text-iridescent">Made with gradient mesh & aurora.</p>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({
  title,
  links,
  onClick,
}: {
  title: string
  links: string[]
  onClick: (label: string) => void
}) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-fg">{title}</h4>
      <ul className="mt-3 space-y-2.5">
        {links.map((l) => (
          <li key={l}>
            <button
              onClick={() => onClick(l)}
              className="cursor-pointer text-sm text-muted-foreground transition-colors hover:text-fg"
            >
              {l}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
