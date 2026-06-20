import { Triangle, Globe, MessageSquare, Send } from "lucide-react"
import { NAV_LINKS } from "@/data"

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="relative overflow-hidden border-t border-neon-blue/30 bg-void pt-16">
      {/* grid horizon accent */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 overflow-hidden opacity-40">
        <div className="grid-horizon absolute inset-0" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-10 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-sm border border-neon-cyan/60 bg-neon-cyan/10 shadow-[0_0_14px_rgba(21,240,255,0.5)]">
                <Triangle className="h-4 w-4 fill-neon-cyan text-neon-cyan" />
              </span>
              <span className="font-display text-lg font-800 tracking-[0.18em] text-ink">
                NOVA<span className="neon-pink">//</span>DRIVE
              </span>
            </div>
            <p className="mt-4 text-sm text-ink-dim">
              The synthwave-grade compute deck. Engineered in the present for the
              future that 1985 promised us.
            </p>
            <div className="mt-6 flex gap-3">
              {[MessageSquare, Globe, Send].map((Icon, i) => (
                <a
                  key={i}
                  href="#comms"
                  onClick={(e) => {
                    e.preventDefault()
                    go("#comms")
                  }}
                  aria-label="social link"
                  className="grid h-10 w-10 cursor-pointer place-items-center rounded-sm border border-neon-blue/40 bg-void/60 text-ink-dim transition-colors hover:border-neon-cyan hover:text-neon-cyan"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-3">
            <div className="col-span-2 sm:col-span-3">
              <span className="hud-label">Navigation</span>
            </div>
            {NAV_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="cursor-pointer text-left font-mono text-sm uppercase tracking-wider text-ink-dim transition-colors hover:text-neon-cyan"
              >
                {l.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="scan-divider mt-12" />
        <div className="mt-6 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
            © 2026 NOVA//DRIVE SYSTEMS
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
            Built in the future, shipped today.
          </p>
        </div>
      </div>
    </footer>
  )
}
