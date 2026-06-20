import { useEffect, useState } from "react"
import { Sparkles, Menu, X, ArrowUpRight } from "lucide-react"
import { navLinks } from "@/data"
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

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-[28px] px-4 py-3 transition-all duration-300 sm:px-6",
          scrolled ? "clay backdrop-blur-md" : "clay-soft"
        )}
      >
        {/* logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group flex cursor-pointer items-center gap-3"
          aria-label="Stellar Launch home"
        >
          <span
            className="clay-chip flex h-10 w-10 items-center justify-center rounded-2xl text-white"
            style={{ ["--c1" as string]: "#c4b5fd", ["--c2" as string]: "#8b5cf6" }}
          >
            <Sparkles className="h-5 w-5" strokeWidth={2.4} />
          </span>
          <span className="leading-none">
            <span className="font-display block text-[17px] font-700 tracking-tight text-clay-ink">
              Stellar Launch
            </span>
            <span className="block text-[10px] font-600 uppercase tracking-[0.28em] text-clay-muted">
              awards
            </span>
          </span>
        </button>

        {/* desktop links */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="squish cursor-pointer rounded-2xl px-4 py-2 text-sm font-600 text-clay-muted transition-colors hover:bg-white/70 hover:text-clay-ink"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => go("#entry")}
            className="clay-btn hidden cursor-pointer items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-700 sm:inline-flex"
          >
            Enter now
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.6} />
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className="clay-soft flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl text-clay-ink lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* mobile sheet */}
      {open && (
        <div className="clay mx-auto mt-3 max-w-6xl rounded-[28px] p-3 lg:hidden">
          {navLinks.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="squish block w-full cursor-pointer rounded-2xl px-4 py-3 text-left text-base font-600 text-clay-ink hover:bg-white/70"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => go("#entry")}
            className="clay-btn mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-5 py-3 text-base font-700"
          >
            Enter now <ArrowUpRight className="h-4 w-4" strokeWidth={2.6} />
          </button>
        </div>
      )}
    </header>
  )
}
