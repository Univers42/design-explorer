import { useEffect, useState } from "react"
import { Film, Menu, X } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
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
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-sepia-deep/30 bg-cream/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group flex cursor-pointer items-center gap-2.5"
        >
          <span
            className={cn(
              "grid size-9 place-items-center rounded-frame border border-ink/30 transition-colors",
              scrolled ? "bg-ink text-cream" : "bg-cream/70 text-ink"
            )}
          >
            <Film className="size-4.5" strokeWidth={1.6} />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg tracking-tight text-ink">
              Aetheris
            </span>
            <span className="date-stamp text-[9px] uppercase">Voyage · Est. 1974</span>
          </span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="cursor-pointer rounded-frame px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft transition-colors hover:text-rust"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => go("#contact")}
            className="ml-2 cursor-pointer rounded-frame bg-ink px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-cream shadow-film transition-transform hover:-translate-y-0.5 hover:bg-rust"
          >
            Book a Roll
          </button>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="grid size-10 cursor-pointer place-items-center rounded-frame border border-ink/30 text-ink md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-sepia-deep/30 bg-cream/95 px-5 pb-5 pt-2 backdrop-blur-md md:hidden">
          {NAV_LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="block w-full cursor-pointer border-b border-sepia-deep/20 py-3 text-left font-mono text-xs uppercase tracking-[0.14em] text-ink-soft"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => go("#contact")}
            className="mt-4 w-full cursor-pointer rounded-frame bg-ink py-3 font-mono text-xs uppercase tracking-[0.14em] text-cream"
          >
            Book a Roll
          </button>
        </div>
      )}
    </header>
  )
}
