import { Hexagon, Share2, Bird, MessageSquare } from "lucide-react"
import { NAV_LINKS } from "@/data"

const COLS = [
  { h: "Protocol", links: ["Smart Vaults", "Fluid Streams", "Finality Engine", "Audits"] },
  { h: "Developers", links: ["Docs", "SDK", "CLI", "GitHub"] },
  { h: "Community", links: ["Discord", "Governance", "Blog", "Bug Bounty"] },
]

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="mx-auto w-full max-w-[1536px] px-3 pb-8 md:px-5">
      <div className="border border-border-neon bg-panel/40 p-8 chamfer-lg md:p-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <span className="grid size-9 place-items-center bg-neon-cyan text-void chamfer-sm">
                <Hexagon className="size-5" strokeWidth={2.4} />
              </span>
              <span className="font-display text-lg font-extrabold tracking-[0.25em] text-ink neon-text">
                RIVR
              </span>
            </div>
            <p className="mt-4 max-w-xs font-mono text-xs leading-relaxed text-ink-dim">
              A non-custodial DeFi trading protocol for fluid asset streams.
              Stake, route and settle at the speed of the network.
            </p>
            <div className="mt-5 flex gap-2">
              {[Bird, Share2, MessageSquare].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="grid size-9 cursor-pointer place-items-center border border-border-neon text-ink-dim transition-colors hover:border-neon-cyan hover:text-neon-cyan chamfer-sm"
                  aria-label="social link"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {COLS.map((c) => (
            <div key={c.h}>
              <p className="font-display text-xs font-bold uppercase tracking-[0.22em] text-neon-cyan">
                {c.h}
              </p>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => {
                  const navHit = NAV_LINKS.find(
                    (n) => n.label.toLowerCase() === l.toLowerCase()
                  )
                  return (
                    <li key={l}>
                      <a
                        href={navHit?.href ?? "#"}
                        onClick={(e) => {
                          e.preventDefault()
                          if (navHit) go(navHit.href)
                        }}
                        className="cursor-pointer font-mono text-xs text-ink-dim transition-colors hover:text-ink"
                      >
                        {l}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border-neon pt-6 md:flex-row">
          <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-faint">
            © 2026 RIVR Labs · all systems nominal
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-faint">
            <span className="text-neon-lime">●</span> mainnet · block #21,447,902
          </p>
        </div>
      </div>
    </footer>
  )
}
