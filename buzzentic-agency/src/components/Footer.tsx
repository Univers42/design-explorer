import { NAV_LINKS } from "@/data"

const SOCIAL = ["TikTok", "Instagram", "YouTube", "LinkedIn"]

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="border-t-2 border-ink bg-buzz text-ink">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: "smooth" })
              }}
              className="flex items-center gap-2"
            >
              <span className="grid size-8 place-items-center rounded-[2px] bg-ink text-buzz font-black text-lg leading-none">
                B
              </span>
              <span className="text-xl font-extrabold tracking-tight">Buzzentic</span>
            </a>
            <p className="mt-4 text-[15px] font-medium leading-relaxed text-ink/80">
              The agency that makes your videos and reels viral. Short-form strategy, editing and
              distribution — engineered for the algorithm.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.14em]">Explore</h4>
              <ul className="mt-4 flex flex-col gap-2">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={(e) => {
                        e.preventDefault()
                        go(l.href)
                      }}
                      className="cursor-pointer text-[15px] font-medium text-ink/80 flat-t hover:text-ink"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.14em]">Social</h4>
              <ul className="mt-4 flex flex-col gap-2">
                {SOCIAL.map((s) => (
                  <li key={s}>
                    <a
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault()
                        go("#contact")
                      }}
                      className="cursor-pointer text-[15px] font-medium text-ink/80 flat-t hover:text-ink"
                    >
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.14em]">Contact</h4>
              <ul className="mt-4 flex flex-col gap-2 text-[15px] font-medium text-ink/80">
                <li>hello@buzzentic.co</li>
                <li>Brooklyn, NY</li>
                <li>Mon–Fri, 9–6 EST</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t-2 border-ink pt-6 sm:flex-row sm:items-center">
          <p className="text-sm font-semibold text-ink/70">
            © {new Date().getFullYear()} Buzzentic Agency. All rights reserved.
          </p>
          <p className="text-sm font-semibold text-ink/70">
            Built loud, flat &amp; fast.
          </p>
        </div>
      </div>
    </footer>
  )
}
