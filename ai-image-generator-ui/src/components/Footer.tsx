import { Hexagon, GitFork, Rss, Send } from "lucide-react"

const COLS = [
  { h: "CONSOLE", links: ["Forge", "Systems", "Gallery", "API Docs"] },
  { h: "MISSION", links: ["About", "Changelog", "Status", "Security"] },
  { h: "PROTOCOL", links: ["Terms", "Privacy", "Provenance", "Contact"] },
]

export function Footer() {
  return (
    <footer className="relative border-t border-cyan/20 bg-void/70">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="relative grid h-8 w-8 place-items-center">
                <Hexagon className="h-8 w-8 text-cyan" strokeWidth={1} />
                <span className="absolute h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_10px_#00e5ff]" />
              </span>
              <span className="font-display text-base font-extrabold tracking-[0.2em] text-ink">
                NOVA<span className="text-cyan">//</span>FORGE
              </span>
            </a>
            <p className="mt-4 max-w-xs font-mono text-xs leading-relaxed text-muted">
              The heads-up generative image console. Type a prompt, steer the
              latent grid, ship the frame.
            </p>
            <div className="mt-5 flex gap-3">
              {[GitFork, Rss, Send].map((Icon, i) => (
                <a
                  key={i}
                  href="#deploy"
                  aria-label="social link"
                  className="grid h-9 w-9 cursor-pointer place-items-center border border-cyan/25 text-muted transition-colors hover:border-cyan hover:text-cyan"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {COLS.map((c) => (
            <div key={c.h}>
              <h4 className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-cyan/70">
                {c.h}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      className="font-mono text-xs text-muted transition-colors hover:text-cyan"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-cyan/12 pt-6 font-mono text-[0.65rem] tracking-wide text-faint sm:flex-row">
          <span>© {new Date().getFullYear()} NOVA//FORGE SYSTEMS · ALL SIGNALS RESERVED</span>
          <span className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 animate-blip bg-lime shadow-[0_0_8px_#7dff8a]" />
            ALL SYSTEMS NOMINAL
          </span>
        </div>
      </div>
    </footer>
  )
}
