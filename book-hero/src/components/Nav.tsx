import { useEffect, useState } from "react"
import { Menu, X, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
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
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        className={cn(
          "glass glass-sheen mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6",
          scrolled && "glass-strong shadow-[0_18px_50px_-22px_rgba(76,29,149,0.55)]"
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
          <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-violet to-fuchsia text-white shadow-[0_8px_20px_-6px_rgba(124,58,237,0.7)]">
            <BookOpen className="size-4.5" />
          </span>
          <span className="font-serif text-lg font-bold tracking-tight">Book Hero</span>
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
              className="cursor-pointer rounded-full px-3.5 py-2 text-sm font-medium text-foreground/75 transition-colors hover:bg-white/45 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            className="hidden sm:inline-flex"
            onClick={() => go("#editions")}
          >
            Pre-order
          </Button>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-[var(--glass-border)] bg-white/40 backdrop-blur-md transition hover:bg-white/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass-strong mx-auto mt-2 max-w-6xl rounded-3xl p-3 md:hidden">
          <div className="flex flex-col">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className="cursor-pointer rounded-2xl px-4 py-3 text-base font-medium text-foreground/80 transition hover:bg-white/55"
              >
                {l.label}
              </a>
            ))}
            <Button className="mt-2 w-full" onClick={() => go("#editions")}>
              Pre-order the edition
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
