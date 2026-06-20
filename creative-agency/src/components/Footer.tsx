import { Send, Globe, Zap } from "lucide-react"
import { Wordmark } from "./Logo"
import { navLinks } from "@/data"

export function Footer() {
  return (
    <footer className="relative border-t border-bitcoin/15 bg-ledger/60">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Wordmark className="flex items-center gap-2" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-fg-muted">
              The Bitcoin-native creative growth collective. We turn attention
              into digital gold for bold Web3 brands.
            </p>
            <div className="mt-5 flex gap-2.5">
              {[Zap, Globe, Send].map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault()
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }}
                  aria-label="Social link"
                  className="grid size-9 cursor-pointer place-items-center rounded-pill border border-bitcoin/20 text-fg-muted transition-colors hover:border-bitcoin/60 hover:text-bitcoin"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">Protocol</p>
            <ul className="mt-4 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault()
                      document.querySelector(l.href)?.scrollIntoView({ behavior: "smooth" })
                    }}
                    className="cursor-pointer text-sm text-fg-muted transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">Network</p>
            <ul className="mt-4 space-y-3 font-mono text-sm text-fg-muted">
              <li className="flex items-center justify-between">
                <span>Status</span>
                <span className="flex items-center gap-1.5 text-green-400">
                  <span className="size-1.5 animate-pulse-dot rounded-full bg-green-400" /> Operational
                </span>
              </li>
              <li className="flex items-center justify-between">
                <span>Block</span>
                <span className="text-bitcoin">#842,109</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Settlement</span>
                <span className="text-white">BTC / Lightning</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-center sm:flex-row sm:text-left">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
            © 2026 METRX Collective — settled on-chain
          </p>
          <p className="font-mono text-[11px] text-fg-muted">
            Not financial advice. <span className="text-bitcoin">DYOR.</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
