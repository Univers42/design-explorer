const columns = [
  {
    title: "Product",
    links: ["Markets", "Staking & yield", "Custody", "Pricing", "Mobile app"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Press", "Blog", "Contact"],
  },
  {
    title: "Resources",
    links: ["Help center", "Proof of Reserves", "API docs", "Status", "Fees"],
  },
  {
    title: "Legal",
    links: ["Terms", "Privacy", "Risk disclosure", "Licenses", "Cookies"],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-secondary/20">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
                <span className="font-display text-base font-black">A</span>
              </span>
              <span className="font-display text-lg font-bold tracking-wide">
                AURUM
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              The regulated home for crypto wealth. Buy, stake and grow with
              custody you can verify.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-foreground">
                {col.title}
              </h3>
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

        <div className="mt-14 border-t border-border/70 pt-8">
          <p className="text-xs leading-relaxed text-muted-foreground">
            Aurum is a demo interface built to showcase UI/UX design — it is not a
            real financial product and no services are offered. Crypto assets are
            volatile and your capital is at risk. Nothing here is investment advice.
          </p>
          <div className="mt-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <p className="font-mono text-xs text-muted-foreground">
              © 2026 Aurum Labs. All rights reserved.
            </p>
            <p className="font-mono text-xs text-muted-foreground">
              Crafted with the ui-ux-pro-max skill + shadcn/ui MCP
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
