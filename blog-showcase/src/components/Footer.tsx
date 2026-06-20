import { Aperture, Camera, AtSign, Globe, Rss } from "lucide-react"

const COLS = [
  { title: "Journal", links: ["Latest", "Gear", "Lighting", "Editing"] },
  { title: "Studio", links: ["About", "Process", "Prints", "Contact"] },
  { title: "More", links: ["Newsletter", "Workshops", "Licensing", "Archive"] },
]

export function Footer() {
  return (
    <footer className="px-5 pb-10 pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="cell-surface rounded-pod p-8 md:p-12">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <a
                href="#top"
                className="flex items-center gap-2.5 font-display text-lg font-bold text-sap"
              >
                <span className="grid size-9 place-items-center rounded-full bg-chloro/15 text-chloro breathe">
                  <Aperture className="size-5" />
                </span>
                Behind the<span className="bio-gradient-text"> Lens</span>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-fern">
                A living photography journal — grown frame by frame, breathing
                with light.
              </p>
              <div className="mt-5 flex gap-2">
                {[Camera, AtSign, Globe, Rss].map((Icon, i) => (
                  <a
                    key={i}
                    href="#newsletter"
                    aria-label="social link"
                    className="grid size-10 cursor-pointer place-items-center rounded-full border border-cell-wall/70 text-fern transition-all hover:-translate-y-0.5 hover:border-chloro/60 hover:text-chloro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chloro/60"
                  >
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>

            {COLS.map((col) => (
              <div key={col.title}>
                <p className="font-display text-sm font-semibold text-sap">
                  {col.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#journal"
                        className="text-sm text-fern transition-colors hover:text-spore"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-cell-wall/50 pt-6 text-xs text-lichen sm:flex-row">
            <p>© {new Date().getFullYear()} Behind the Lens · August Renner</p>
            <p>Biomimetic / Organic 2.0 — built to feel alive.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
