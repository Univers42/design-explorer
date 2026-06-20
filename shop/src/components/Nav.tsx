import { useEffect, useState } from "react"
import { Menu, X, Leaf } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { Daisy } from "./Daisy"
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
        scrolled ? "py-2" : "py-4"
      )}
    >
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 transition-all duration-500 sm:px-6",
          scrolled &&
            "mx-3 rounded-[1.75rem] border border-forest/15 bg-petal/80 px-4 py-2 shadow-soft backdrop-blur-md sm:mx-auto"
        )}
      >
        <button
          onClick={() => go("#top")}
          className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-forest-deep cursor-pointer"
        >
          <Daisy className="h-8 w-8 anim-spin-slow" />
          <span>
            Wild<span className="text-moss">Daisy</span>
          </span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="rounded-full px-4 py-2 text-sm font-medium text-bark/70 transition-colors hover:bg-sage/40 hover:text-forest-deep cursor-pointer"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => go("#scents")}
            className="hidden items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-petal shadow-leaf transition-transform hover:-translate-y-0.5 sm:inline-flex cursor-pointer"
          >
            <Leaf className="h-4 w-4" />
            Shop scents
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/20 bg-petal/70 text-forest-deep md:hidden cursor-pointer"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* mobile sheet */}
      <div
        className={cn(
          "mx-3 mt-2 overflow-hidden rounded-[1.5rem] border border-forest/15 bg-petal/95 shadow-leaf backdrop-blur-md transition-all duration-300 md:hidden",
          open ? "max-h-96 opacity-100" : "pointer-events-none max-h-0 opacity-0"
        )}
      >
        <div className="flex flex-col p-3">
          {NAV_LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="rounded-xl px-4 py-3 text-left text-base font-medium text-bark/80 transition-colors hover:bg-sage/40 cursor-pointer"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => go("#scents")}
            className="mt-2 rounded-xl bg-forest px-4 py-3 text-center text-base font-semibold text-petal cursor-pointer"
          >
            Shop scents
          </button>
        </div>
      </div>
    </header>
  )
}
