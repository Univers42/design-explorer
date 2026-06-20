import { Marquee } from "./Marquee"
import { NAV_LINKS } from "@/data"

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="relative border-t border-line bg-ink">
      {/* giant kinetic wordmark */}
      <div className="overflow-hidden border-b border-line py-8">
        <Marquee
          items={["VISUAL", "VISUAL", "VISUAL"]}
          className="font-display text-6xl font-bold uppercase tracking-tight text-outline md:text-[10rem]"
          itemClassName="mx-8"
        />
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-10">
        <div>
          <div className="font-display text-xl font-bold tracking-[0.18em]">VISUAL</div>
          <p className="mt-4 max-w-xs font-body text-sm text-paper-dim">
            A creative visual studio making type that moves, breathes, speaks and reacts.
            Built frame by frame since 2026.
          </p>
        </div>

        <nav>
          <div className="label mb-4">Navigate</div>
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => { e.preventDefault(); go(l.href) }}
                  className="cursor-pointer font-body text-sm text-paper/80 transition-colors hover:text-accent"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <div className="label mb-4">Studio</div>
          <ul className="flex flex-col gap-2 font-body text-sm text-paper/80">
            <li>hello@visual.studio</li>
            <li>Berlin · Remote</li>
            <li className="flex gap-4 pt-2">
              {["Instagram", "Vimeo", "Are.na"].map((s) => (
                <a key={s} href="#contact" onClick={(e) => { e.preventDefault(); go("#contact") }} className="cursor-pointer transition-colors hover:text-accent">
                  {s}
                </a>
              ))}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-2 px-5 py-6 font-mono text-xs text-paper-dim sm:flex-row sm:items-center md:px-10">
          <span>© 2026 VISUAL STUDIO — ALL FRAMES RESERVED</span>
          <span className="uppercase tracking-[0.2em]">Kinetic typography · in motion</span>
        </div>
      </div>
    </footer>
  )
}
