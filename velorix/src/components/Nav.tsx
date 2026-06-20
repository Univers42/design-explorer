import { useEffect, useState } from "react"
import { Menu, X, Hexagon } from "lucide-react"
import { NAV_ITEMS } from "@/data"
import { cn } from "@/lib/utils"

function Logo() {
  return (
    <a href="#top" className="group flex items-center gap-2.5" aria-label="Velorix home">
      <span className="relative grid h-9 w-9 place-items-center rounded-xl chip-3d">
        <Hexagon className="h-5 w-5 text-gold-400" strokeWidth={2.2} />
        <span className="absolute inset-0 rounded-xl ring-1 ring-gold-500/30" />
      </span>
      <span className="font-display text-lg font-extrabold tracking-tight text-steel-100">
        VELO<span className="gold-text">RIX</span>
      </span>
    </a>
  )
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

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
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 sm:px-5",
          scrolled
            ? "panel-3d mx-3 sm:mx-auto backdrop-blur-xl"
            : "border border-transparent bg-transparent"
        )}
      >
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-steel-300 transition-colors hover:text-steel-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#funds"
            className="hidden rounded-xl px-4 py-2 text-sm font-semibold text-steel-200 ring-1 ring-steel-300/20 transition-colors hover:text-steel-100 hover:ring-gold-500/40 sm:inline-flex"
          >
            Investor login
          </a>
          <a
            href="#contact"
            className="rake hidden rounded-xl px-4 py-2 text-sm font-bold gold-foil sm:inline-flex"
          >
            Request access
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-xl chip-3d lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? (
              <X className="h-5 w-5 text-steel-100" />
            ) : (
              <Menu className="h-5 w-5 text-steel-100" />
            )}
          </button>
        </div>
      </div>

      {/* mobile sheet */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        <div
          className={cn(
            "absolute inset-0 bg-navy-950/70 backdrop-blur-md transition-opacity duration-500",
            open ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setOpen(false)}
        />
        <div
          className={cn(
            "panel-3d absolute inset-x-3 top-20 origin-top rounded-2xl p-5 transition-all duration-500",
            open ? "scale-100 opacity-100" : "pointer-events-none -translate-y-3 scale-95 opacity-0"
          )}
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-steel-200 transition-colors hover:bg-white/5 hover:text-steel-100"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2 border-t border-steel-300/10 pt-4">
            <a
              href="#funds"
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-center text-sm font-semibold text-steel-200 ring-1 ring-steel-300/20"
            >
              Investor login
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-center text-sm font-bold gold-foil"
            >
              Request access
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
