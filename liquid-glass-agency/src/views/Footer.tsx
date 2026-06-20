import { NAV_LINKS } from "@/data"

export function Footer({ onContact }: { onContact: () => void }) {
  const go = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <footer className="relative border-t border-white/10 bg-[#05070d]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: "smooth" })
              }}
              className="flex items-center gap-2.5"
            >
              <span className="grid size-8 place-items-center rounded-full bg-white text-[#05070d]">
                <span className="font-heading text-lg leading-none">L</span>
              </span>
              <span className="font-heading text-2xl">Luma</span>
            </a>
            <p className="mt-4 text-[15px] leading-relaxed text-white/55 text-pretty">
              An AI-native design agency crafting luxury, editorial digital
              experiences for ambitious brands.
            </p>
          </div>

          <div className="flex flex-wrap gap-12">
            <div>
              <h4 className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-white/40">
                Explore
              </h4>
              <ul className="space-y-3">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={(e) => {
                        e.preventDefault()
                        go(l.href)
                      }}
                      className="cursor-pointer text-sm text-white/65 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-white/40">
                Connect
              </h4>
              <ul className="space-y-3 text-sm text-white/65">
                <li>
                  <a
                    href="mailto:studio@luma.agency"
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    studio@luma.agency
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault()
                      onContact()
                    }}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    Start a project
                  </a>
                </li>
                <li>Dribbble · Instagram · LinkedIn</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Luma Agency. All rights reserved.</p>
          <p>Designed by AI. Perfected by people.</p>
        </div>
      </div>
    </footer>
  )
}
