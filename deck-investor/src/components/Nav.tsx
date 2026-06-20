import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { NAV } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b-2 border-ink bg-bg/95 backdrop-blur transition-shadow",
        scrolled ? "shadow-hard-sm" : ""
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Logo: geometric mark + wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            go("#top")
          }}
          className="group flex items-center gap-2.5"
          aria-label="FORMA home"
        >
          <span className="flex h-9 w-9 items-center justify-center border-2 border-ink bg-ink">
            <span className="relative h-5 w-5">
              <span className="absolute left-0 top-0 h-5 w-2.5 rounded-l-full bg-red" />
              <span className="absolute right-0 top-0 h-2.5 w-2.5 bg-yellow" />
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-blue" />
            </span>
          </span>
          <span className="font-display text-xl font-black uppercase tracking-tight">
            Forma
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <button
              key={item.href}
              onClick={() => go(item.href)}
              className="border-2 border-transparent px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wide hover:border-ink hover:bg-yellow"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => go("#round")}
            className="press hidden border-2 border-ink bg-red px-4 py-2 font-mono text-xs font-bold uppercase tracking-wide text-cream shadow-hard-sm sm:inline-block"
          >
            View the Round
          </button>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="press flex h-10 w-10 items-center justify-center border-2 border-ink bg-cream shadow-hard-sm lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Top color bar — Bauhaus signature stripe */}
      <div className="flex h-1.5 w-full">
        <span className="h-full flex-1 bg-red" />
        <span className="h-full flex-1 bg-blue" />
        <span className="h-full flex-1 bg-yellow" />
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t-2 border-ink bg-bg lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 sm:px-6">
            {NAV.map((item) => (
              <button
                key={item.href}
                onClick={() => go(item.href)}
                className="press border-2 border-ink bg-cream px-4 py-3 text-left font-mono text-sm font-bold uppercase tracking-wide shadow-hard-sm"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => go("#round")}
              className="press border-2 border-ink bg-red px-4 py-3 text-left font-mono text-sm font-bold uppercase tracking-wide text-cream shadow-hard-sm"
            >
              View the Round
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
