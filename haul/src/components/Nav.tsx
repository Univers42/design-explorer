import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { Logo } from "./Logo"
import { cn } from "@/lib/utils"

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-3 transition-[margin,box-shadow] sm:px-6",
          scrolled &&
            "mt-3 border-[3px] border-ink bg-paper shadow-brutal-sm sm:mx-4"
        )}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="flex items-center gap-3 cursor-pointer"
        >
          <Logo size={40} />
          <span className="font-display text-2xl leading-none tracking-tight">
            HAUL<span className="text-red">!</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault()
                go(l.href)
              }}
              className="press cursor-pointer border-[3px] border-transparent px-3 py-1.5 font-mono text-sm font-bold uppercase tracking-wide hover:border-ink hover:bg-acid"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#book"
            onClick={(e) => {
              e.preventDefault()
              go("#book")
            }}
            className="press cursor-pointer inline-flex items-center gap-2 border-[3px] border-ink bg-ink px-5 py-2 font-display text-sm uppercase text-acid shadow-brutal-sm"
          >
            Book a haul
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="press grid h-11 w-11 cursor-pointer place-items-center border-[3px] border-ink bg-acid shadow-brutal-sm md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="mx-4 mt-2 border-[3px] border-ink bg-paper p-3 shadow-brutal md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className="press cursor-pointer border-[3px] border-ink bg-white px-4 py-3 font-display uppercase shadow-brutal-sm"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#book"
              onClick={(e) => {
                e.preventDefault()
                go("#book")
              }}
              className="press cursor-pointer border-[3px] border-ink bg-ink px-4 py-3 text-center font-display uppercase text-acid shadow-brutal-sm"
            >
              Book a haul
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
