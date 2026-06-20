import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Studio", href: "#studio" },
  { label: "About", href: "#about" },
  { label: "Journal", href: "#journal" },
  { label: "Reach Us", href: "#reach" },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 sm:px-8",
          scrolled &&
            "liquid-glass glass-pill mx-3 max-w-6xl px-5 py-2.5 sm:mx-auto"
        )}
      >
        <a
          href="#home"
          className="font-display text-3xl tracking-tight text-foreground transition-opacity hover:opacity-80"
        >
          Velorah
          <sup className="text-xs aurora-text">®</sup>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "text-sm transition-colors hover:text-foreground",
                i === 0 ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#reach"
            className="liquid-glass glass-pill hidden cursor-pointer px-6 py-2.5 text-sm text-foreground transition-transform hover:scale-[1.03] md:inline-flex"
          >
            Begin Journey
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="liquid-glass glass-pill flex size-10 cursor-pointer items-center justify-center text-foreground md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* mobile sheet */}
      {open && (
        <div className="mx-3 mt-2 md:hidden">
          <div className="liquid-glass flex flex-col gap-1 rounded-3xl p-3">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#reach"
              onClick={() => setOpen(false)}
              className="aurora-ribbon mt-1 rounded-2xl px-4 py-3 text-center text-sm font-medium text-[#03142b]"
            >
              Begin Journey
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
