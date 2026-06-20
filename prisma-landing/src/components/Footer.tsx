import { Marquee } from "./Marquee"
import { NAV } from "@/data"
import { Sparkles, Camera, Film, Music, Asterisk } from "lucide-react"

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="relative overflow-hidden border-t-4 border-ink bg-ink text-chaos-cream">
      {/* giant marquee */}
      <div className="border-b-4 border-chaos-cream/20 py-4">
        <Marquee>
          <span className="mx-6 flex items-center gap-6 font-bungee text-5xl uppercase text-chaos-lime sm:text-7xl">
            PRISMA
            <Asterisk className="h-8 w-8 text-chaos-pink sm:h-12 sm:w-12" strokeWidth={3} />
            MAKE A MESS
            <Asterisk className="h-8 w-8 text-chaos-cyan sm:h-12 sm:w-12" strokeWidth={3} />
          </span>
        </Marquee>
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-3">
        <div>
          <button onClick={() => go("#top")} className="group flex cursor-pointer items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rotate-[-6deg] border-[3px] border-chaos-cream bg-chaos-pink text-chaos-cream shadow-[3px_3px_0_0_#fff6e9] transition-transform group-hover:rotate-6">
              <Sparkles className="h-5 w-5" strokeWidth={2.5} />
            </span>
            <span className="font-anton text-3xl leading-none">
              PRISMA<span className="text-chaos-pink">***</span>
            </span>
          </button>
          <p className="mt-4 max-w-xs font-grotesk text-sm text-chaos-cream/70">
            A worldwide creative studio with no HQ and no chill. Visual artists,
            filmmakers and storytellers, bound by zero labels.
          </p>
          <div className="mt-5 flex gap-3">
            {[Camera, Film, Music].map((Icon, i) => (
              <a
                key={i}
                href="#top"
                onClick={(e) => { e.preventDefault(); go("#top") }}
                aria-label="social"
                className="grid h-11 w-11 cursor-pointer place-items-center border-[3px] border-chaos-cream bg-transparent text-chaos-cream shadow-[3px_3px_0_0_#fff6e9] transition-transform hover:-translate-y-1 hover:bg-chaos-pink"
              >
                <Icon className="h-5 w-5" strokeWidth={2.5} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-archivo text-xs uppercase tracking-widest text-chaos-lime">Wander</h3>
          <ul className="mt-4 grid gap-2">
            {NAV.map((n) => (
              <li key={n.href}>
                <button
                  onClick={() => go(n.href)}
                  className="cursor-pointer font-grotesk text-base font-medium text-chaos-cream/80 transition-colors hover:text-chaos-cyan"
                >
                  {n.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-archivo text-xs uppercase tracking-widest text-chaos-lime">The pitch</h3>
          <p className="mt-4 font-grotesk text-base text-chaos-cream/80">
            Got a wild idea? Don't sit on it.
          </p>
          <button
            onClick={() => go("#inquiries")}
            className="mt-4 inline-flex cursor-pointer items-center border-[3px] border-chaos-cream bg-chaos-yellow px-5 py-3 font-archivo text-xs uppercase tracking-wide text-ink shadow-[4px_4px_0_0_#fff6e9] transition-transform hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none"
          >
            Join the lab
          </button>
        </div>
      </div>

      <div className="border-t-4 border-chaos-cream/20 px-4 py-5 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wide text-chaos-cream/50 sm:flex-row">
          <span>© {new Date().getFullYear()} PRISMA CREATIVE STUDIO — NO HQ, ALL CHAOS</span>
          <span>BUILT LOUD ✦ NO LABELS ✦ STAY WEIRD</span>
        </div>
      </div>
    </footer>
  )
}
