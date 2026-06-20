import { Plane } from "lucide-react"
import { NAV_LINKS } from "@/data"

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="border-t border-hairline bg-canvas">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2 text-ink">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink text-white">
                <Plane className="h-4 w-4 -rotate-45" />
              </span>
              <span className="text-xl font-semibold tracking-tight">SkyElite</span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-ink-soft">
              Premium private aviation, made accessible. On-demand charter,
              transparent rates and a concierge that never sleeps.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-ink">Explore</h4>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => go(l.href)}
                    className="text-sm text-ink-soft transition-colors hover:text-ink"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-ink">Operations</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
              <li>concierge@skyelite.air</li>
              <li>+1 (888) 555-FLY9</li>
              <li>24/7 — every day of the year</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-hairline pt-6 text-xs text-ink-muted sm:flex-row">
          <p>© {new Date().getFullYear()} SkyElite Private Jets. All rights reserved.</p>
          <p>ARGUS Platinum · Wyvern Wingman · IS-BAO Stage 3</p>
        </div>
      </div>
    </footer>
  )
}
