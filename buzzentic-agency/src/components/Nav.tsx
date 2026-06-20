import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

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

  // Transparent over the video hero (spec); becomes a flat ink bar once scrolled.
  const dark = scrolled
  const linkColor = dark ? "text-paper" : "text-paper"

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 flat-t",
        dark ? "bg-ink" : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="flex items-center gap-2 text-paper"
        >
          {/* Flat solid square mark — no shadow, no gradient */}
          <span className="grid size-8 place-items-center rounded-[2px] bg-buzz text-ink font-black text-lg leading-none">
            B
          </span>
          <span className="text-xl font-extrabold tracking-tight">Buzzentic</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className={cn(
                  "cursor-pointer rounded-[2px] px-3 py-2 text-sm font-semibold flat-t hover:bg-white/10",
                  linkColor
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button variant="buzz" size="sm" onClick={() => go("#contact")}>
            Get a free audit
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid size-10 cursor-pointer place-items-center rounded-[2px] text-paper flat-t hover:bg-white/10 md:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t-2 border-paper/20 bg-ink md:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault()
                    go(l.href)
                  }}
                  className="block cursor-pointer rounded-[2px] px-3 py-3 text-base font-semibold text-paper flat-t hover:bg-white/10"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <Button variant="buzz" className="w-full" onClick={() => go("#contact")}>
                Get a free audit
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
