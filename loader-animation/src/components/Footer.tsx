import { Globe, Share2, Mail } from "lucide-react"

const COLS = [
  { title: "Product", links: ["Loaders", "Materials", "Pricing", "Changelog"] },
  { title: "Resources", links: ["Docs", "Figma kit", "Examples", "Support"] },
  { title: "Company", links: ["About", "Workshop blog", "License", "Contact"] },
]

export function Footer() {
  return (
    <footer className="px-3 pb-6 md:px-6">
      <div className="leather grain raise stitch mx-auto max-w-6xl rounded-tactile p-8 md:p-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <div className="flex items-center gap-3">
              <span className="brass bevel-brass flex h-11 w-11 items-center justify-center rounded-xl text-xl font-black text-walnut">
                L
              </span>
              <span className="emboss-brass font-serif text-2xl italic text-brass-light">
                LoomKit
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-parchment/70">
              Tactile, material-rich loading screens for React. Crafted in the
              workshop, shipped to your app.
            </p>
            <div className="mt-5 flex gap-3">
              {[Globe, Share2, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault()
                    document.querySelector("#top")?.scrollIntoView({ behavior: "smooth" })
                  }}
                  className="brushed inset-well tactile flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-walnut"
                  aria-label="Social link"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brass-light/80">
                {col.title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      onClick={(e) => {
                        e.preventDefault()
                        document.querySelector("#top")?.scrollIntoView({ behavior: "smooth" })
                      }}
                      className="cursor-pointer text-sm text-parchment/70 transition-colors hover:text-brass-light"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-brass/20 pt-6 text-xs text-parchment/55 sm:flex-row">
          <span>© {new Date().getFullYear()} LoomKit Workshop. Built by hand.</span>
          <span className="font-mono">v1.0 — brass edition</span>
        </div>
      </div>
    </footer>
  )
}
