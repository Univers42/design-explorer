import { Camera, MessageCircle, Play } from "lucide-react"
import { NAV_LINKS } from "@/data"

const SHOP = ["Riser 1", "Blacktop", "Flash Low", "Apparel", "Accessories"]
const COMPANY = ["About", "Athletes", "Stores", "Careers", "Press"]

export default function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5 font-display text-2xl uppercase tracking-tight">
              <svg viewBox="0 0 40 40" className="size-9" aria-hidden="true">
                <circle cx="20" cy="20" r="18" fill="var(--orange)" stroke="var(--paper)" strokeWidth="3" />
                <path
                  d="M2 20h36M20 2v36M7 7c8 6 8 20 0 26M33 7c-8 6-8 20 0 26"
                  fill="none"
                  stroke="var(--paper)"
                  strokeWidth="2.2"
                />
              </svg>
              Slam<span className="text-pink">Dunk</span>
            </div>
            <p className="mt-4 max-w-xs font-sans font-medium text-paper/70">
              Basketball gear built for players who own the court. Loud by design,
              brutal on performance.
            </p>
            <div className="mt-6 flex gap-3">
              {[Camera, MessageCircle, Play].map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault()
                    go("#top")
                  }}
                  aria-label="Social link"
                  className="flex size-11 cursor-pointer items-center justify-center border-[3px] border-paper bg-ink transition-colors hover:bg-pink hover:text-ink"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Explore" items={NAV_LINKS.map((l) => l.label)} hrefs={NAV_LINKS.map((l) => l.href)} go={go} />
          <FooterCol title="Shop" items={SHOP} hrefs={SHOP.map(() => "#gear")} go={go} />
          <FooterCol title="Company" items={COMPANY} hrefs={COMPANY.map(() => "#top")} go={go} />
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t-[3px] border-paper/30 pt-6 sm:flex-row sm:items-center">
          <p className="font-sans text-sm font-medium text-paper/60">
            © {new Date().getFullYear()} SlamDunk Athletics. All rights reserved.
          </p>
          <p className="font-display text-sm uppercase tracking-widest text-pink">
            Rise Up · Game On
          </p>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({
  title,
  items,
  hrefs,
  go,
}: {
  title: string
  items: string[]
  hrefs: string[]
  go: (href: string) => void
}) {
  return (
    <div>
      <h3 className="font-display text-sm uppercase tracking-widest text-cyan">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {items.map((it, i) => (
          <li key={it}>
            <a
              href={hrefs[i]}
              onClick={(e) => {
                e.preventDefault()
                go(hrefs[i])
              }}
              className="cursor-pointer font-sans font-medium text-paper/75 transition-colors hover:text-yellow"
            >
              {it}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
