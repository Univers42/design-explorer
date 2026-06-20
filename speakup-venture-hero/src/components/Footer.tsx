import { Logo } from "./Logo"
import { NAV_LINKS } from "@/data"

const SOCIAL = ["TWITTER", "DRIBBBLE", "GITHUB", "DISCORD"]

export function Footer() {
  return (
    <footer className="border-t-4 border-ink bg-void-2">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 md:px-10">
        <div>
          <a href="#top" className="flex w-fit items-center gap-3">
            <span className="grid size-9 place-items-center border-4 border-ink bg-coin pixel-shadow-sm">
              <Logo className="size-5" color="#0b0420" />
            </span>
            <span className="font-pixel text-sm text-paper">
              SPEAK<span className="text-coin">UP</span>
            </span>
          </a>
          <p className="mt-5 max-w-xs font-terminal text-xl text-mist">
            Creative venture studio. Crafting the improbable, one pixel at a time.
          </p>
        </div>

        <div>
          <h4 className="font-pixel text-[9px] uppercase text-coin">Menu</h4>
          <ul className="mt-5 flex flex-col gap-3">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="font-terminal text-xl text-mist transition-colors hover:text-coin"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-pixel text-[9px] uppercase text-coin">Connect</h4>
          <ul className="mt-5 flex flex-wrap gap-3">
            {SOCIAL.map((s) => (
              <li key={s}>
                <a
                  href="#contact"
                  className="inline-block border-4 border-ink bg-night px-3 py-2 font-pixel text-[8px] text-paper pixel-press pixel-shadow-sm transition-colors hover:bg-coin hover:text-ink"
                >
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t-4 border-ink px-5 py-5 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="font-pixel text-[8px] text-mist">
            © 2026 SPEAKUP · INSERT COIN TO CONTINUE
          </p>
          <p className="font-pixel text-[8px] text-mist">
            MADE IN <span className="text-magenta anim-blink">8-BIT</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
