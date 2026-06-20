import { Camera, Film, Globe, Mail } from "lucide-react"
import { NAV_LINKS } from "@/data"

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="border-t border-sepia-deep/30 bg-cream-deep/70 px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-frame bg-ink text-cream">
                <Film className="size-4.5" strokeWidth={1.6} />
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg text-ink">Aetheris Voyage</span>
                <span className="date-stamp text-[9px] uppercase">
                  Voyage · Est. 1974
                </span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Slow, analog journeys developed like a roll of film. Made for people
              who'd rather expose one good frame than chase a hundred.
            </p>
            <div className="mt-5 flex gap-2.5">
              {[Camera, Globe, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    go("#contact")
                  }}
                  aria-label="Social link"
                  className="grid size-10 cursor-pointer place-items-center rounded-frame border border-ink/25 text-ink-soft transition-colors hover:border-rust hover:text-rust"
                >
                  <Icon className="size-4.5" strokeWidth={1.6} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft/70">
                Explore
              </h4>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <button
                      onClick={() => go(l.href)}
                      className="cursor-pointer font-display text-base text-ink transition-colors hover:text-rust"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft/70">
                Darkroom
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
                <li>hello@aetherisvoyage.co</li>
                <li>+33 1 74 00 19 74</li>
                <li>Rue de la Pellicule, Paris</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-sepia-deep/25 pt-6 sm:flex-row">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/60">
            © {new Date().getFullYear()} Aetheris Voyage · Developed with grain
          </p>
          <p className="date-stamp text-[10px] uppercase">▸ NO. 044 / 050</p>
        </div>
      </div>
    </footer>
  )
}
