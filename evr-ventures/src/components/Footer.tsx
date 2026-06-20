import { NAV_LINKS } from "@/data"

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black py-16 text-white">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <span className="text-2xl font-bold tracking-wider">EVR</span>
            <p className="mt-4 max-w-xs leading-relaxed text-white/55">
              Evolve Responsible Ventures. Navigating the route to impactful
              regeneration — capital deployed with conviction, governed without
              compromise.
            </p>
          </div>

          <nav className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Navigate
            </span>
            {NAV_LINKS.map((l) => (
              <button
                key={l.label}
                onClick={() => document.querySelector(l.href)?.scrollIntoView({ behavior: "smooth" })}
                className="w-fit cursor-pointer text-left text-white/75 transition-colors hover:text-gold-deep"
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Compliance
            </span>
            <span className="text-white/75">SEC Registered RIA · CRD #318204</span>
            <span className="text-white/75">SOC 2 Type II · UN PRI A+</span>
            <span className="text-white/75">ir@evrventures.com</span>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs uppercase tracking-[0.2em] text-white/40 md:flex-row md:items-center">
          <span>Evolve Responsible Ventures</span>
          <span>© 2026 EVR · All rights reserved</span>
        </div>
      </div>
    </footer>
  )
}
