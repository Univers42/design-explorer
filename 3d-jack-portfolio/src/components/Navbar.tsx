import { useEffect, useState } from "react"
import { Menu, X, Box } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  function go(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault()
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-line bg-stage/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 pt-6 md:px-10 md:pt-8">
        <a
          href="#top"
          onClick={(e) => go(e, "#top")}
          className="flex items-center gap-2 text-lg font-semibold uppercase tracking-wider text-ink transition-opacity duration-200 hover:opacity-70"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-line-strong bg-panel">
            <Box className="h-4 w-4 text-silver-hi" strokeWidth={1.6} />
          </span>
          Jack
        </a>

        {/* desktop links */}
        <div className="hidden items-center gap-8 md:flex lg:gap-12">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => go(e, l.href)}
              className="text-sm font-medium uppercase tracking-wider text-ink transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="grid h-10 w-10 cursor-pointer place-items-center rounded-lg border border-line bg-panel text-ink transition-colors hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver-hi md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* mobile menu */}
      <div
        className={cn(
          "overflow-hidden transition-[max-height] duration-300 md:hidden",
          open ? "max-h-80" : "max-h-0"
        )}
      >
        <div className="mx-auto flex max-w-[1400px] flex-col gap-1 px-6 pb-6 pt-4">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => go(e, l.href)}
              className="rounded-lg px-3 py-3 text-base font-medium uppercase tracking-wider text-ink transition-colors hover:bg-panel"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  )
}
