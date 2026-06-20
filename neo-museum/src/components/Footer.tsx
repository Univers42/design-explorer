import { Radio, Rss, Send, Satellite } from "lucide-react"
import { navLinks } from "@/data"

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="relative border-t border-[rgba(138,77,255,0.3)] bg-[rgba(7,4,23,0.9)]">
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#ff2e97,#19e3ff,transparent)] shadow-[0_0_18px_rgba(255,46,151,0.5)]" />
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid size-8 place-items-center border border-[#ff2e97] bg-[rgba(255,46,151,0.12)] shadow-[0_0_14px_rgba(255,46,151,0.5)]">
                <Radio className="size-4 text-[#ff2e97]" />
              </span>
              <span className="font-display text-sm font-extrabold tracking-[0.28em] text-[#eae6ff]">
                NEO<span className="neon-pink">·</span>MUSEUM
              </span>
            </div>
            <p className="mt-4 max-w-sm font-body text-sm leading-relaxed text-[#9b93cf]">
              Natural history, reprogrammed. A retro-futurist archive of deep
              time — open daily, transmitting forever.
            </p>
            <p className="mt-5 font-hud text-[10px] uppercase tracking-[0.2em] text-[#5d567f]">
              198X FUTURE WING · GRID SECTOR 07 · OPEN 09:00–22:00
            </p>
          </div>

          <div>
            <h4 className="font-hud text-[11px] uppercase tracking-[0.25em] text-[#19e3ff]">
              Navigate
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => go(l.href)}
                    className="cursor-pointer font-body text-sm text-[#9b93cf] transition-colors hover:text-[#19e3ff]"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-hud text-[11px] uppercase tracking-[0.25em] text-[#ff2e97]">
              Transmit
            </h4>
            <div className="mt-4 flex gap-3">
              {[Rss, Send, Satellite].map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault()
                    go("#top")
                  }}
                  className="grid size-10 cursor-pointer place-items-center border border-[rgba(25,227,255,0.35)] text-[#9b93cf] transition-all hover:border-[#19e3ff] hover:text-[#19e3ff] hover:shadow-[0_0_16px_rgba(25,227,255,0.4)]"
                  aria-label="Social link"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
            <p className="mt-5 font-hud text-[11px] uppercase tracking-[0.18em] text-[#7d76b3]">
              uplink@neo.museum
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[rgba(138,77,255,0.2)] pt-6 font-hud text-[10px] uppercase tracking-[0.2em] text-[#5d567f] md:flex-row">
          <p>© 198X–{new Date().getFullYear()} NEO MUSEUM · ALL TIMELINES RESERVED</p>
          <p className="flicker text-[#19e3ff]">◈ SIGNAL STABLE · 60FPS ◈</p>
        </div>
      </div>
    </footer>
  )
}
