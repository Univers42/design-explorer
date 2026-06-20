import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

function BallMark() {
  return (
    <svg viewBox="0 0 40 40" className="size-8 shrink-0" aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="var(--orange)" stroke="var(--ink)" strokeWidth="3" />
      <path
        d="M2 20h36M20 2v36M7 7c8 6 8 20 0 26M33 7c-8 6-8 20 0 26"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="2.4"
      />
    </svg>
  )
}

export default function Nav() {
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
    el?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b-[3px] border-ink bg-paper transition-shadow",
        scrolled && "shadow-block-sm"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            go("#top")
          }}
          className="flex items-center gap-2.5 font-display text-xl uppercase tracking-tight text-ink"
        >
          <BallMark />
          Slam<span className="text-pink">Dunk</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault()
                go(l.href)
              }}
              className="cursor-pointer border-[3px] border-transparent px-3 py-1.5 font-display text-sm uppercase tracking-wide text-ink transition-colors hover:border-ink hover:bg-cyan"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <Button size="sm" variant="dark" onClick={() => go("#drops")}>
            Shop Drops
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex size-11 cursor-pointer items-center justify-center border-[3px] border-ink bg-yellow shadow-block-sm transition-transform active:translate-x-0.5 active:translate-y-0.5 md:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t-[3px] border-ink bg-paper md:hidden">
          <div className="flex flex-col gap-2 px-4 py-4">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className="cursor-pointer border-[3px] border-ink bg-card px-4 py-3 font-display text-base uppercase tracking-wide text-ink shadow-block-sm transition-colors hover:bg-cyan"
              >
                {l.label}
              </a>
            ))}
            <Button variant="dark" className="mt-1 w-full" onClick={() => go("#drops")}>
              Shop Drops
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
