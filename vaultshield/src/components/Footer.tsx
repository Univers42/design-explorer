import { Logo } from "./Logo"
import { NAV_LINKS } from "@/data"

const COLS = [
  { title: "Product", links: ["Vault", "Plans", "Install", "Security", "Changelog"] },
  { title: "Company", links: ["About", "Blog", "Careers", "Press"] },
  { title: "Legal", links: ["Privacy", "Terms", "Audit reports", "Status"] },
]

export function Footer() {
  return (
    <footer className="border-t border-oled-line bg-black">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <Logo />
              <span className="text-[15px] font-bold tracking-tight text-ink">
                Vault<span className="text-neon-green glow-green">Shield</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-ink-mute">
              The OLED-native, zero-knowledge password manager. Engineered in
              true black for the way you actually live.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-oled-line bg-oled-900 px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-neon-green pulse" />
              <span className="mono text-[11px] uppercase tracking-wider text-ink-mute">
                All systems operational
              </span>
            </div>
          </div>

          {COLS.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-semibold text-ink">{c.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      className="text-sm text-ink-mute transition-colors hover:text-neon-green"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-oled-line pt-6 sm:flex-row sm:items-center">
          <p className="mono text-xs text-ink-faint">
            © {new Date().getFullYear()} VaultShield Labs · SOC 2 Type II · #000000
          </p>
          <nav className="flex flex-wrap gap-5">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-xs text-ink-mute transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
