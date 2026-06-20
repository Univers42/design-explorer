import { NAV_LINKS } from "@/data"

function scrollTo(href: string) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
}

export function Footer() {
  return (
    <footer className="border-t-2 border-marker bg-marker px-6 py-14 text-paper md:px-12 lg:px-16">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-hand text-4xl font-bold">VEX</span>
            <span className="font-mono text-xs uppercase tracking-widest text-kraft">
              /ventures
            </span>
          </div>
          <p className="mt-3 max-w-sm font-mono text-sm text-paper/70">
            A bold ventures studio. Investing, building and advisory — made raw,
            on purpose.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-8 gap-y-3">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault()
                scrollTo(l.href)
              }}
              className="cursor-pointer font-mono text-sm text-paper/80 underline-offset-4 hover:text-kraft hover:underline"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              scrollTo("#contact")
            }}
            className="cursor-pointer font-mono text-sm text-paper/80 underline-offset-4 hover:text-kraft hover:underline"
          >
            Contact
          </a>
        </nav>
      </div>

      <div className="mt-10 flex flex-col gap-2 border-t-2 border-dashed border-paper/30 pt-6 font-mono text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} VEX Ventures Studio. Nothing here is polished.</span>
        <span className="text-kraft">Made raw — built in the open.</span>
      </div>
    </footer>
  )
}
