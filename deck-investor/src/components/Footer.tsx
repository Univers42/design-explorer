import { ArrowUpRight } from "lucide-react"
import { NAV } from "@/data"

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="bg-ink text-cream">
      {/* Big CTA band */}
      <div className="border-b-2 border-cream/20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center">
          <h2 className="font-display text-[clamp(2rem,6vw,4rem)] font-black uppercase leading-[0.9] text-cream">
            Build the floor
            <br />
            <span className="text-yellow">of the future.</span>
          </h2>
          <button
            onClick={() => go("#round")}
            className="press inline-flex items-center gap-2 border-2 border-cream bg-yellow px-7 py-4 font-mono text-sm font-bold uppercase tracking-widest text-ink shadow-[6px_6px_0_0_#f0c020]"
          >
            Request access
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center border-2 border-cream bg-cream">
              <span className="relative h-5 w-5">
                <span className="absolute left-0 top-0 h-5 w-2.5 rounded-l-full bg-red" />
                <span className="absolute right-0 top-0 h-2.5 w-2.5 bg-yellow" />
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-blue" />
              </span>
            </span>
            <span className="font-display text-xl font-black uppercase">Forma</span>
          </div>
          <p className="mt-4 max-w-sm font-body text-sm leading-relaxed text-cream/60">
            The operating system for industrial automation. Connect every
            machine, predict every failure, program the whole floor.
          </p>
          <div className="mt-5 flex gap-2">
            <span className="h-3 w-3 bg-red" />
            <span className="h-3 w-3 rounded-full bg-yellow" />
            <span className="h-3 w-3 bg-blue" />
          </div>
        </div>

        <div className="md:col-span-3">
          <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-cream/50">
            Deck
          </h4>
          <ul className="mt-4 flex flex-col gap-2.5">
            {NAV.map((n) => (
              <li key={n.href}>
                <button
                  onClick={() => go(n.href)}
                  className="font-body text-sm font-medium text-cream/80 hover:text-yellow"
                >
                  {n.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-cream/50">
            Contact
          </h4>
          <ul className="mt-4 flex flex-col gap-2.5 font-body text-sm text-cream/80">
            <li>investors@forma.systems</li>
            <li>Munich · Detroit · Osaka</li>
            <li className="font-mono text-xs uppercase tracking-widest text-cream/50">
              Series B · February 2026
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t-2 border-cream/20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center font-mono text-[11px] uppercase tracking-widest text-cream/50 sm:flex-row sm:px-6 sm:text-left">
          <span>© 2026 FORMA Systems GmbH · Confidential</span>
          <span>Designed in the Bauhaus tradition · Form follows function</span>
        </div>
      </div>
    </footer>
  )
}
