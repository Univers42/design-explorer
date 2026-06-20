import { useEffect, useState } from "react"
import { Menu, X, Sprout, ArrowUpRight } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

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
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        className={cn(
          "mx-auto mt-3 flex max-w-6xl items-center justify-between gap-4 px-4 py-3 transition-all duration-500 sm:mt-4 sm:px-6",
          scrolled
            ? "mx-3 rounded-full border border-border/70 bg-cream/85 backdrop-blur-md shadow-soft sm:mx-6"
            : "border border-transparent"
        )}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            go("#top")
          }}
          className="flex items-center gap-2.5"
        >
          <span className="grid size-9 place-items-center rounded-leaf bg-terracotta text-primary-foreground shadow-soft">
            <Sprout className="size-5" />
          </span>
          <span className="font-serif text-lg leading-none tracking-tight text-bark">
            Space Voyage
          </span>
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
              className="cursor-pointer rounded-full px-3.5 py-2 text-sm font-medium text-bark-soft transition-colors hover:bg-bark/5 hover:text-bark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <Button size="sm" onClick={() => go("#launch")}>
            Claim a Spot
            <ArrowUpRight className="size-4" />
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid size-10 cursor-pointer place-items-center rounded-full border border-border bg-card text-bark transition-colors hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="mx-3 mt-2 rounded-3xl border border-border bg-cream/95 p-3 shadow-lift backdrop-blur-md md:hidden">
          <div className="flex flex-col">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className="cursor-pointer rounded-2xl px-4 py-3 text-sm font-medium text-bark transition-colors hover:bg-bark/5"
              >
                {l.label}
              </a>
            ))}
            <Button className="mt-2 w-full" onClick={() => go("#launch")}>
              Claim a Spot
              <ArrowUpRight className="size-4" />
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
