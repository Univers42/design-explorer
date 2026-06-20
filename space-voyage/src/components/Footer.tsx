import { Sprout } from "lucide-react"
import { FOOTER_LINKS } from "@/data"

function go(href: string) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-bark px-4 pb-10 pt-16 text-cream">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                go("#top")
              }}
              className="flex w-fit items-center gap-2.5"
            >
              <span className="grid size-9 place-items-center rounded-leaf bg-terracotta text-cream">
                <Sprout className="size-5" />
              </span>
              <span className="font-serif text-lg tracking-tight">Space Voyage</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/70">
              Earthbound craft for the long journey out. Handmade expeditions
              beyond the sky, flown the patient way.
            </p>
          </div>

          {FOOTER_LINKS.map((col) => (
            <div key={col.heading}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-cream/60">
                {col.heading}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#launch"
                      onClick={(e) => {
                        e.preventDefault()
                        go("#launch")
                      }}
                      className="cursor-pointer text-sm text-cream/80 transition-colors hover:text-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream/40 focus-visible:rounded"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-6 text-sm text-cream/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Space Voyage. Made by hand, flown slowly.</p>
          <div className="flex gap-6">
            <a
              href="#launch"
              onClick={(e) => {
                e.preventDefault()
                go("#launch")
              }}
              className="cursor-pointer transition-colors hover:text-cream"
            >
              Privacy
            </a>
            <a
              href="#launch"
              onClick={(e) => {
                e.preventDefault()
                go("#launch")
              }}
              className="cursor-pointer transition-colors hover:text-cream"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
