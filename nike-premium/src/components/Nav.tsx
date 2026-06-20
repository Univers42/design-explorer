import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { NAV_LINKS } from "@/data"
import BubbleMenu from "./BubbleMenu"

function Wordmark() {
  return (
    <a
      href="#top"
      className="group flex items-center gap-2 text-lg font-extrabold tracking-tight"
      aria-label="VOLT home"
    >
      <span className="grid size-8 place-items-center rounded-md bg-volt text-[#08080a]">
        <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
          <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
        </svg>
      </span>
      <span className="text-foreground">VOLT</span>
    </a>
  )
}

export function Nav() {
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
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={cn(
            "flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300",
            scrolled ? "glass shadow-lg shadow-black/30" : "bg-transparent"
          )}
        >
          <Wordmark />

          {/* Desktop links */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#buy"
              className="hidden rounded-full bg-volt px-5 py-2.5 text-sm font-bold text-[#08080a] transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:inline-flex"
            >
              Shop now
            </a>

            {/* Mobile bubble menu (GSAP) */}
            <div className="relative md:hidden">
              <BubbleMenu
                useFixedPosition={false}
                menuBg="#111114"
                menuContentColor="#f5f5f4"
                menuAriaLabel="Open navigation"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
