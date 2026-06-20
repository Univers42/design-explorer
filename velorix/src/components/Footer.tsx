import { Hexagon } from "lucide-react"
import { NAV_ITEMS } from "@/data"

const LEGAL = ["Disclosures", "Privacy", "Terms", "Form ADV"]

export function Footer() {
  return (
    <footer className="relative border-t border-steel-300/10 bg-navy-950/60">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl chip-3d">
                <Hexagon className="h-5 w-5 text-gold-400" strokeWidth={2.2} />
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight text-steel-100">
                VELO<span className="gold-text">RIX</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-steel-400">
              Industrial private capital. We own and operate the real-economy assets that
              compound through cycles — engineered for durable return.
            </p>
            <p className="mt-5 font-mono text-xs text-steel-400">
              48 Harbor Works, Suite 1900 · Chicago, IL
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-steel-200">
              Navigate
            </h4>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-steel-400 transition-colors hover:text-gold-400"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-steel-200">
              Legal
            </h4>
            <ul className="mt-4 space-y-2.5">
              {LEGAL.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-sm text-steel-400 transition-colors hover:text-gold-400"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-steel-300/10 pt-6">
          <p className="text-xs leading-relaxed text-steel-400">
            © {new Date().getFullYear()} Velorix Industrial Partners, LP. For accredited and
            institutional investors only. This site is for informational purposes and does not
            constitute an offer to sell or a solicitation to buy any security. Past performance
            is not indicative of future results. Targets are objectives, not guarantees.
          </p>
        </div>
      </div>
    </footer>
  )
}
