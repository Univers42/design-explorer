import { Aperture, Camera, Videotape, Radio } from "lucide-react"

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
}

const COLS = [
  { h: "Product", links: ["Reel", "Darkroom", "Editions", "Field Notes"] },
  { h: "Studio", links: ["About", "Press kit", "Careers", "Contact"] },
  { h: "Legal", links: ["Privacy", "Terms", "Licenses", "Cookies"] },
]

const MAP: Record<string, string> = {
  Reel: "features",
  Darkroom: "showcase",
  Editions: "pricing",
  "Field Notes": "faq",
  Contact: "contact",
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-ink/15 bg-cream-deep/50 pt-16">
      <div className="sprockets pointer-events-none absolute inset-x-0 top-0 h-6 opacity-30" aria-hidden />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 pb-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-cream shadow-[var(--shadow-stamp)]">
                <Aperture className="h-5 w-5" />
              </span>
              <span className="font-display text-2xl text-ink">Nexora</span>
            </div>
            <p className="mt-4 max-w-xs font-body text-sm leading-relaxed text-ink-soft">
              Curiosity-led tools for truth-seeking minds. Ask with confidence —
              developed like film, powered by AI.
            </p>
            <div className="mt-5 flex gap-3">
              {[Camera, Videotape, Radio].map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollTo("top")
                  }}
                  className="grid h-9 w-9 cursor-pointer place-items-center rounded-sm border border-ink/25 text-ink-soft transition-colors hover:border-rust hover:text-rust"
                  aria-label="social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {COLS.map((c) => (
            <div key={c.h}>
              <h4 className="font-type text-[11px] uppercase tracking-[0.24em] text-rust">
                {c.h}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <button
                      onClick={() => MAP[l] && scrollTo(MAP[l])}
                      className="cursor-pointer font-body text-sm text-ink-soft transition-colors hover:text-rust"
                    >
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-ink/15 py-6 sm:flex-row">
          <p className="font-type text-[11px] uppercase tracking-[0.2em] text-ink-soft">
            © 1974–2026 Nexora Film Co.
          </p>
          <p className="font-type text-[11px] uppercase tracking-[0.2em] text-ink-soft">
            Shot on 35mm · Developed by AI
          </p>
        </div>
      </div>
    </footer>
  )
}
