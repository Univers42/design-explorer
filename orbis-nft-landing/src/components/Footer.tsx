import { Activity, Mail, Send, MessageCircle } from "lucide-react"

const cols = [
  { title: "Dashboard", links: ["Overview", "Collections", "Holders", "Roadmap"] },
  { title: "Collection", links: ["Mint", "Rarity index", "Marketplace", "Staking"] },
  { title: "Resources", links: ["Docs", "Smart contract", "Audit", "Brand kit"] },
]

const socials = [
  { icon: Mail, label: "Email" },
  { icon: Send, label: "Telegram" },
  { icon: MessageCircle, label: "Discord" },
]

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-white">
                <Activity className="h-5 w-5" />
              </span>
              <span className="font-display text-[15px] font-700 text-white">
                Orbis<span className="text-brand-soft">.Nft</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-white/60">
              Beyond Earth, measured to the decimal. The executive intelligence
              dashboard for the Orbis NFT collection.
            </p>
            <div className="mt-5 flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#top"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/12 bg-white/5 text-white/80 transition-all hover:border-brand/50 hover:bg-white/10 hover:text-white"
                >
                  <s.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="font-mono text-[11px] font-700 uppercase tracking-wider text-white/45">
                {c.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#top" className="text-[13.5px] text-white/70 transition-colors hover:text-white">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[12px] text-white/45">
            © {new Date().getFullYear()} Orbis.Nft — Collection Intelligence
          </p>
          <div className="flex items-center gap-2 font-mono text-[11px] text-white/45">
            <span className="status-dot status-dot--pulse" style={{ background: "#16a34a", color: "#16a34a" }} />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  )
}
