import { useEffect, useState } from "react"
import { Menu, X, Star } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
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
        "fixed inset-x-0 top-0 z-50 transition-none",
        scrolled ? "bg-paper" : "bg-transparent"
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6",
          scrolled && "border-b-[3px] border-ink"
        )}
      >
        {/* Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            go("#top")
          }}
          className="group flex cursor-pointer items-center gap-2"
        >
          <span className="flex size-10 items-center justify-center border-brutal bg-ink text-paper shadow-brutal-sm group-hover:bg-red">
            <Star className="size-5" fill="currentColor" />
          </span>
          <span className="font-mono text-lg font-bold tracking-tight">
            COSMIC<span className="text-red">*</span>
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault()
                go(l.href)
              }}
              className="cursor-pointer border-2 border-transparent px-3 py-2 font-mono text-sm font-bold uppercase tracking-wide hover:border-ink hover:bg-yellow focus-visible:border-ink focus-visible:bg-yellow focus-visible:outline-none"
            >
              {l.label}
            </a>
          ))}
          <Button
            variant="ink"
            size="sm"
            className="ml-2"
            onClick={() => go("#contact")}
          >
            Start a project
          </Button>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex size-10 cursor-pointer items-center justify-center border-brutal bg-yellow text-ink shadow-brutal-sm press md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-b-[3px] border-ink bg-paper px-4 pb-4 md:hidden">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className="cursor-pointer border-brutal bg-paper px-4 py-3 font-mono text-sm font-bold uppercase tracking-wide hover:bg-yellow"
              >
                {l.label}
              </a>
            ))}
            <Button variant="ink" onClick={() => go("#contact")}>
              Start a project
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
