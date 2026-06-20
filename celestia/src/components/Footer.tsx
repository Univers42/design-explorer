import { Radar } from "lucide-react"
import { NAV_LINKS } from "@/data"

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="relative border-t border-line bg-deep/60">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="relative grid size-8 place-items-center border border-hud/60 chamfer">
                <Radar className="size-4 text-hud" />
              </span>
              <span className="font-display text-lg font-extrabold tracking-[0.22em] text-ink glow-text-soft">
                CELESTIA
              </span>
            </div>
            <p className="mt-4 max-w-xs font-body text-sm leading-relaxed text-ink-dim">
              Deep-space mission control for the new orbital economy. Built for
              operators who keep their eyes on the sky.
            </p>
          </div>

          <div>
            <div className="font-mono text-[10px] tracking-[0.25em] text-hud uppercase">
              NAVIGATION
            </div>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => go(l.href)}
                    className="cursor-pointer font-mono text-xs tracking-[0.1em] text-ink-dim uppercase transition-colors hover:text-hud"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-mono text-[10px] tracking-[0.25em] text-hud uppercase">
              STATION STATUS
            </div>
            <ul className="mt-4 space-y-2.5 font-mono text-xs tracking-[0.1em] text-ink-dim uppercase">
              <li className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-hud anim-blink" /> ALL
                SYSTEMS NOMINAL
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-hud" /> 37 / 37 STATIONS
                ONLINE
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-amber" /> MAINT WINDOW
                0400Z
              </li>
            </ul>
          </div>
        </div>

        <div className="my-9 hud-divider" />

        <div className="flex flex-col items-center justify-between gap-3 font-mono text-[10px] tracking-[0.2em] text-ink-dim uppercase sm:flex-row">
          <span>© 2026 CELESTIA ORBITAL SYSTEMS // ALL VECTORS RESERVED</span>
          <span className="flex items-center gap-2">
            BUILD 3.07.12
            <span className="size-1.5 rounded-full bg-hud anim-blink" />
          </span>
        </div>
      </div>
    </footer>
  )
}
