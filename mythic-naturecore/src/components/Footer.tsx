import { Leaf, Globe, Send, Rss } from "lucide-react"
import { NAV } from "@/data"

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="relative overflow-hidden border-t border-biolum/15 bg-void-2/50 pt-16 pb-8">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[44rem] -translate-x-1/2 animate-morph-slow bg-chloro/10 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group flex cursor-pointer items-center gap-2.5"
            >
              <span className="relative grid size-9 place-items-center">
                <span className="absolute inset-0 animate-morph animate-breathe bg-gradient-to-br from-chloro to-biolum" />
                <Leaf className="relative z-10 size-4.5 text-void" strokeWidth={2.4} />
              </span>
              <span className="font-display text-xl text-spore">Mythos</span>
            </button>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist">
              A mythic nature brand growing living rituals from nine wild
              biomes. Carbon-negative. Forever regenerative.
            </p>
            <div className="mt-5 flex gap-3">
              {[Globe, Send, Rss].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-label="Social link"
                  className="grid size-10 cursor-pointer place-items-center rounded-full glass-cell text-mist transition-colors hover:text-biolum"
                >
                  <Icon className="size-4.5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg text-spore">Explore</h4>
            <ul className="mt-4 flex flex-col gap-2.5">
              {NAV.map((n) => (
                <li key={n.href}>
                  <button
                    onClick={() => go(n.href)}
                    className="cursor-pointer text-sm text-mist transition-colors hover:text-biolum"
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg text-spore">The biome</h4>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-mist">
              <li>Regenerative sourcing</li>
              <li>Carbon ledger</li>
              <li>Ingredient glossary</li>
              <li>Press &amp; lore</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-biolum/10 pt-6 text-xs text-mist/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Mythos Botanica. Grown, not made.</p>
          <p>Biomimetic / Organic 2.0 — built living.</p>
        </div>
      </div>
    </footer>
  )
}
