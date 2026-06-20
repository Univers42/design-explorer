import { LogoIcon } from "@/components/LogoIcon"
import { NAV_LINKS } from "@/data"

const COLS = [
  {
    title: "Product",
    links: ["Network", "Ecosystem", "Rewards", "Wallet", "Reserves"],
  },
  {
    title: "Developers",
    links: ["Docs", "API", "Attestations", "Status", "Brand kit"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Press", "Legal", "Privacy"],
  },
]

export function Footer() {
  return (
    <footer className="px-3 pb-3">
      <div className="glass-strong mx-auto max-w-[88rem] overflow-hidden rounded-[2rem] px-6 py-12 md:px-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex w-fit items-center gap-2">
              <LogoIcon className="h-7 w-7 text-foreground" />
              <span className="font-display text-2xl font-semibold tracking-tight text-foreground">
                Halo
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              The reward-powered digital dollar. Fully reserved, instantly
              settled, natively earning.
            </p>
            <nav className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="cursor-pointer text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>

          {COLS.map((c) => (
            <div key={c.title}>
              <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
                {c.title}
              </h4>
              <ul className="mt-4 flex flex-col gap-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      className="cursor-pointer text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/50 pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Halo Money. Not a bank. Digital dollars
            are not FDIC insured.
          </p>
          <p className="text-xs text-muted-foreground">
            Reserves attested on-chain · 1:1 redeemable
          </p>
        </div>
      </div>
    </footer>
  )
}
