import { BookOpen } from "lucide-react"
import { BRAND } from "@/data"

const cols = [
  {
    title: "The Library",
    links: ["Guided paths", "Free prologues", "Mentors", "Credentials"],
  },
  {
    title: "The Studio",
    links: ["Our story", "Storytellers", "Careers", "Press kit"],
  },
  {
    title: "Reading room",
    links: ["Help center", "Community", "Contact", "Status"],
  },
]

function go(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-twilight-2 bg-twilight text-paper">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember to-transparent" />
        <div className="absolute -bottom-24 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(124,92,255,0.25),transparent)]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: "smooth" })
              }}
              className="inline-flex cursor-pointer items-center gap-2.5"
            >
              <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground">
                <BookOpen className="size-4.5" />
              </span>
              <span className="font-display text-xl font-600">{BRAND.name}</span>
            </a>
            <p className="mt-4 max-w-xs text-pretty leading-relaxed text-paper/65">
              {BRAND.tagline} Learning, told in chapters — so you actually reach
              the last page.
            </p>
            <button
              onClick={() => go("#start")}
              className="mt-6 cursor-pointer rounded-full bg-ember px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-ember-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Begin your story
            </button>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="chapter-label text-ember">{c.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#top"
                        onClick={(e) => {
                          e.preventDefault()
                          window.scrollTo({ top: 0, behavior: "smooth" })
                        }}
                        className="cursor-pointer text-sm text-paper/65 transition-colors hover:text-ember"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-twilight-2 pt-7 text-sm text-paper/55 sm:flex-row">
          <p>© {new Date().getFullYear()} {BRAND.name}. Every page, hand-written.</p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Cookies"].map((l) => (
              <a
                key={l}
                href="#top"
                onClick={(e) => {
                  e.preventDefault()
                  window.scrollTo({ top: 0, behavior: "smooth" })
                }}
                className="cursor-pointer transition-colors hover:text-ember"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
