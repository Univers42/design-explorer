import { NAV_LINKS } from "@/data"

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-[1400px] px-5 py-14 lg:px-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <p className="text-2xl font-bold tracking-tight">BIONOVA</p>
            <p className="mt-3 text-sm text-muted-foreground">
              World-class consultants that empower biotech leaders — from lab to
              launch.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-10 gap-y-3">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className="text-sm font-semibold text-foreground/70 transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                go("#contact")
              }}
              className="text-sm font-semibold text-foreground/70 transition-colors hover:text-foreground"
            >
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Bionova Biotech. All rights reserved.</p>
          <p className="flex gap-5">
            <a href="#top" className="hover:text-foreground">
              Privacy
            </a>
            <a href="#top" className="hover:text-foreground">
              Terms
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
