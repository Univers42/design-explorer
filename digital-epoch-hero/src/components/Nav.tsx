import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

/* Swiss sticky top nav: hairline rule, mono labels, square logo lockup. */
export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b bg-paper/85 backdrop-blur-md transition-colors",
        scrolled ? "border-line" : "border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:px-10">
        {/* Logo lockup */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="group flex items-center gap-3"
        >
          <span className="flex size-8 items-center justify-center bg-ink text-paper transition-colors group-hover:bg-accent">
            <span className="font-mono text-[15px] leading-none">✦</span>
          </span>
          <span className="font-display text-[15px] font-semibold tracking-tight text-ink">
            Digital&nbsp;Epoch
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((l) => (
            <button
              key={l.label}
              onClick={() => go(l.href)}
              className="label cursor-pointer transition-colors hover:text-accent"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center md:flex">
          <button
            onClick={() => go("#contact")}
            className="flex h-9 cursor-pointer items-center bg-ink px-5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-paper transition-colors hover:bg-accent"
          >
            Get in touch
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex size-9 cursor-pointer items-center justify-center border border-line text-ink md:hidden"
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {/* Mobile sheet */}
      {open && (
        <div className="border-t border-line bg-paper md:hidden">
          <div className="mx-auto flex max-w-[1400px] flex-col px-5 py-2">
            {NAV_LINKS.map((l) => (
              <button
                key={l.label}
                onClick={() => go(l.href)}
                className="label cursor-pointer border-b border-line-soft py-4 text-left hover:text-accent"
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => go("#contact")}
              className="mt-4 mb-3 flex h-11 cursor-pointer items-center justify-center bg-ink font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-paper hover:bg-accent"
            >
              Get in touch
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
