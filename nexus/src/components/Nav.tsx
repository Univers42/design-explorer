import { useEffect, useState } from "react"
import { Menu, X, Layers } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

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
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "pt-2" : "pt-3 sm:pt-5"
      )}
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <nav
          className={cn(
            "flex items-center justify-between gap-4 rounded-2xl px-4 py-3 transition-all duration-500 sm:px-6",
            scrolled
              ? "glass-plane elev-3 bg-white/80"
              : "border border-white/15 bg-white/5 backdrop-blur-sm"
          )}
        >
          {/* logo */}
          <button
            onClick={() => go("#home")}
            className={cn(
              "flex items-center gap-2 font-akshar text-xl font-medium tracking-wider transition-colors",
              scrolled ? "text-foreground" : "text-white"
            )}
          >
            <span
              className={cn(
                "grid size-8 place-items-center rounded-lg transition-colors",
                scrolled
                  ? "bg-primary text-white elev-2"
                  : "bg-white/15 text-white backdrop-blur"
              )}
            >
              <Layers className="size-4" />
            </span>
            NEXUS
          </button>

          {/* desktop links */}
          <div className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className={cn(
                  "font-akshar text-base tracking-[0.05em] transition-colors",
                  scrolled
                    ? "text-muted-foreground hover:text-foreground"
                    : "text-white/70 hover:text-white"
                )}
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* desktop CTA */}
          <button
            onClick={() => go("#contact")}
            className={cn(
              "hidden rounded-lg border px-4 py-2 font-akshar text-sm uppercase tracking-[0.05em] transition-all lg:inline-flex",
              scrolled
                ? "border-foreground/15 text-muted-foreground hover:bg-primary hover:text-white hover:elev-2"
                : "border-white/25 text-white/90 hover:bg-white hover:text-primary"
            )}
          >
            Get in touch
          </button>

          {/* mobile toggle */}
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className={cn(
              "inline-flex size-10 items-center justify-center rounded-lg transition-colors lg:hidden",
              scrolled
                ? "text-foreground hover:bg-muted"
                : "text-white hover:bg-white/15"
            )}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>

        {/* mobile sheet — a raised floating plane */}
        {open && (
          <div className="layer-card elev-4 mt-2 overflow-hidden p-2 lg:hidden">
            {NAV_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="block w-full rounded-xl px-4 py-3 text-left font-akshar text-base tracking-[0.05em] text-foreground transition-colors hover:bg-muted"
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => go("#contact")}
              className="mt-1 block w-full rounded-xl bg-primary px-4 py-3 text-center font-akshar text-sm uppercase tracking-[0.05em] text-white"
            >
              Get in touch
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
