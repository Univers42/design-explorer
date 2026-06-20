import { Sparkles, Camera, AtSign, Share2, Heart } from "lucide-react"
import { Marquee } from "@/components/Marquee"
import { navLinks } from "@/data"

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="border-t-[3px] border-ink bg-ink text-paper">
      <div className="border-b-[3px] border-chaos-pink bg-chaos-cyan py-3 text-ink">
        <Marquee
          items={["MADE WITH TOO MUCH", "NO CHILL", "CHAOS IS CURATED", "MORE IS MORE"]}
          sep="✦"
        />
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: "smooth" })
            }}
            className="inline-flex items-center gap-2 font-black text-2xl uppercase tracking-tighter"
          >
            <span className="grid size-10 place-items-center border-[3px] border-paper bg-chaos-pink text-ink">
              <Sparkles className="size-5" />
            </span>
            ARTCORE<span className="text-chaos-pink">//</span>
          </a>
          <p className="mt-4 max-w-xs font-mono text-sm font-bold text-paper/70">
            the maximalist digital art gallery for the terminally online. drop your
            pixels. glitch the grid. sell to the feral internet.
          </p>
          <div className="mt-5 flex gap-3">
            {[Camera, AtSign, Share2].map((Icon, i) => (
              <a
                key={i}
                href="#top"
                onClick={(e) => {
                  e.preventDefault()
                  window.scrollTo({ top: 0, behavior: "smooth" })
                }}
                aria-label="social"
                className="grid size-11 place-items-center border-[3px] border-paper bg-paper text-ink transition-transform hover:-translate-y-1 hover:bg-chaos-green"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
        </div>

        <nav className="flex flex-col gap-3">
          <h4 className="font-black text-sm uppercase tracking-wide text-chaos-yellow">
            wander
          </h4>
          {navLinks.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="w-fit cursor-pointer font-mono text-sm font-bold text-paper/80 transition-colors hover:text-chaos-cyan"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <h4 className="font-black text-sm uppercase tracking-wide text-chaos-yellow">
            legal-ish
          </h4>
          {["terms (read them, lol)", "privacy", "cookie chaos", "press kit"].map((t) => (
            <a
              key={t}
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: "smooth" })
              }}
              className="w-fit font-mono text-sm font-bold text-paper/80 transition-colors hover:text-chaos-pink"
            >
              {t}
            </a>
          ))}
        </div>
      </div>

      <div className="border-t-[3px] border-paper/20 px-4 py-6 text-center sm:px-6">
        <p className="flex items-center justify-center gap-1.5 font-mono text-xs font-bold text-paper/60">
          &copy; {new Date().getFullYear()} ARTCORE// &mdash; built with
          <Heart className="size-3.5 fill-chaos-pink text-chaos-pink" /> + zero chill
        </p>
      </div>
    </footer>
  )
}
