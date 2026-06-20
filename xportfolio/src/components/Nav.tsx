import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-line bg-paper/92 backdrop-blur-sm"
          : "border-b border-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Logo — Anton wordmark with accent tick */}
        <a
          href="#top"
          className="group flex items-baseline gap-1.5"
          aria-label="Brandly home"
        >
          <span className="swiss-display text-2xl tracking-tight text-ink transition-colors group-hover:text-accent">
            Brandly
          </span>
          <span className="size-2 translate-y-[-2px] bg-accent" aria-hidden />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="swiss-label text-ink transition-colors hover:text-accent"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#contact"
            className="swiss-label text-ink transition-colors hover:text-accent"
          >
            Log in
          </a>
          <a
            href="#contact"
            className="flex h-10 items-center border border-ink bg-ink px-5 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-paper transition-colors hover:bg-accent hover:border-accent"
          >
            Start a project
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex size-10 items-center justify-center border border-ink text-ink transition-colors hover:bg-ink hover:text-paper md:hidden cursor-pointer"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-line bg-paper md:hidden">
          <ul className="flex flex-col">
            {NAV_LINKS.map((l, i) => (
              <li key={l.href} className="border-b border-line-soft">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between px-5 py-5 text-ink hover:text-accent"
                >
                  <span className="swiss-display text-2xl">{l.label}</span>
                  <span className="swiss-index text-xs text-ink-mute">
                    0{i + 1}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="px-5 py-6">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="flex h-12 w-full items-center justify-center border border-accent bg-accent font-mono text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-accent-ink"
            >
              Start a project
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
