import { Leaf, Globe, AtSign, Mail } from "lucide-react"

const COLS = [
  {
    title: "Studio",
    links: ["Manifesto", "Field Guide", "Vitals", "Plans"],
    hrefs: ["#manifesto", "#projects", "#vitals", "#plans"],
  },
  {
    title: "Practice",
    links: ["Living Façades", "Biophilic Interiors", "Rewilded Blocks", "Stewardship"],
    hrefs: ["#manifesto", "#manifesto", "#projects", "#plans"],
  },
  {
    title: "Connect",
    links: ["Start a project", "FAQ", "Press kit", "Careers"],
    hrefs: ["#contact", "#faq", "#contact", "#contact"],
  },
]

export function Footer() {
  return (
    <footer className="relative border-t border-hairline bg-black px-6 pt-20 pb-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a
              href="#top"
              className="flex cursor-pointer items-center gap-2 text-fg"
            >
              <span className="grid size-8 place-items-center rounded-md bg-neon text-[#00120a]">
                <Leaf className="size-4" />
              </span>
              <span className="text-sm font-extrabold uppercase tracking-[0.2em]">
                Urban<span className="text-neon">Jungle</span>
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-fg-dim">
              A living-systems studio rewilding the dark city — one breathing
              block at a time.
            </p>
            <div className="mt-6 flex gap-3">
              {[Globe, AtSign, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  aria-label="social link"
                  className="grid size-10 cursor-pointer place-items-center rounded-full border border-hairline text-fg-dim transition-all hover:border-neon/60 hover:text-neon"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-fg-faint">
                {col.title}
              </h4>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((l, i) => (
                  <li key={l}>
                    <a
                      href={col.hrefs[i]}
                      className="cursor-pointer text-sm text-fg-dim transition-colors hover:text-neon"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-hairline pt-8 text-xs text-fg-faint sm:flex-row">
          <p>© {new Date().getFullYear()} Urban Jungle Studio. Grown in the dark.</p>
          <p className="flex items-center gap-2">
            Designed in <span className="text-neon glow-soft">OLED black</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
