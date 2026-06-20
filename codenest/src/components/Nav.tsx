import { useEffect, useState } from "react"
import { Menu, X, Code2 } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { Button } from "@/components/ui/button"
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

  // lock body scroll when the mobile sheet is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const go = (href: string) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between border-[3px] border-ink bg-paper px-4 py-3 transition-shadow sm:px-6",
          scrolled
            ? "shadow-[6px_6px_0_0_var(--color-ink)]"
            : "shadow-[3px_3px_0_0_var(--color-ink)]"
        )}
      >
        {/* Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            go("#top")
          }}
          className="flex cursor-pointer items-center gap-2"
        >
          <span className="grid size-9 place-items-center border-[3px] border-ink bg-lime">
            <Code2 className="size-5" strokeWidth={2.6} />
          </span>
          <span className="font-display text-xl font-black tracking-tight">
            CodeNest
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault()
                go(l.href)
              }}
              className="cursor-pointer border-[3px] border-transparent px-3 py-1.5 font-mono text-sm font-bold uppercase tracking-wide text-ink transition-colors hover:border-ink hover:bg-yellow"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="pink"
            className="hidden sm:inline-flex"
            onClick={() => go("#pricing")}
          >
            Start Free
          </Button>

          {/* Hamburger */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 cursor-pointer place-items-center border-[3px] border-ink bg-cyan shadow-[3px_3px_0_0_var(--color-ink)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile full-screen sheet */}
      {open && (
        <div className="fixed inset-0 top-0 z-40 flex flex-col bg-yellow px-5 pt-24 md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className={cn(
                  "nb-press cursor-pointer border-[3px] border-ink bg-paper px-5 py-4 font-display text-2xl font-black uppercase shadow-[6px_6px_0_0_var(--color-ink)]",
                  i % 2 ? "nb-rot-2" : "nb-rot-1"
                )}
              >
                {l.label}
              </a>
            ))}
            <Button
              variant="ink"
              size="lg"
              className="mt-4 w-full"
              onClick={() => go("#pricing")}
            >
              Start Free
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
