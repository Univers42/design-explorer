import { NAV } from "@/data"
import { PixelSprite } from "./PixelSprite"

export function Footer() {
  return (
    <footer className="bg-void">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-3">
              <PixelSprite name="mushroom" size={4} title="Shamoni" />
              <span className="font-pixel text-lg text-paper">
                SHAM<span className="text-magenta">O</span>NI
              </span>
            </a>
            <p className="mt-5 max-w-xs font-terminal text-xl leading-snug text-[#9a8fc0]">
              A retro pixel-art creative studio. We make worlds you want to
              press start on. Insert coin to continue.
            </p>
            <div className="mt-6 flex gap-3">
              <PixelSprite name="heart" size={3} title="life" />
              <PixelSprite name="star" size={3} title="star" />
              <PixelSprite name="coin" size={3} title="coin" />
            </div>
          </div>

          <div>
            <h4 className="font-pixel text-[9px] uppercase text-cyan">Menu</h4>
            <ul className="mt-5 space-y-3">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="cursor-pointer font-terminal text-xl text-[#c9bdf0] hover:text-gold"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-pixel text-[9px] uppercase text-cyan">Connect</h4>
            <ul className="mt-5 space-y-3">
              {["DISCORD", "ITCH.IO", "TWITTER/X", "DRIBBBLE"].map((s) => (
                <li key={s}>
                  <a
                    href="#contact"
                    className="cursor-pointer font-terminal text-xl text-[#c9bdf0] hover:text-gold"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t-4 border-ink pt-7 sm:flex-row">
          <p className="font-pixel text-[8px] uppercase text-[#7a6f95]">
            © 2026 SHAMONI · ALL PIXELS RESERVED
          </p>
          <p className="font-pixel text-[8px] uppercase text-[#7a6f95]">
            Made with <span className="text-blood">♥</span> &amp; 16 colors{" "}
            <span className="blink text-lime">_</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
