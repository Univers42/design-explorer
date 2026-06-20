import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors",
        scrolled ? "border-ink bg-paper/95 backdrop-blur" : "border-transparent bg-paper"
      )}
    >
      <div className="swiss-container">
        <div className="flex h-16 items-center justify-between">
          {/* Logo: a square mark + monospaced wordmark — strict Swiss lockup */}
          <a href="#top" className="flex items-center gap-3 group" aria-label="Cursor Follow home">
            <span className="grid size-7 place-items-center bg-ink text-paper transition-colors group-hover:bg-signal">
              <span className="block h-2 w-2 border border-paper" />
            </span>
            <span className="font-mono text-sm font-bold tracking-tight">
              cursor<span className="text-signal">/</span>follow
            </span>
          </a>

          {/* Desktop links */}
          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="mono-label text-ink transition-colors hover:text-signal"
              >
                {l.label}
              </a>
            ))}
            <a href="#pricing" className="btn-signal !px-4 !py-2 text-sm">
              Install
            </a>
          </nav>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid size-9 place-items-center border border-ink md:hidden cursor-pointer"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-ink bg-paper md:hidden">
          <nav className="swiss-container flex flex-col py-2">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-rule-soft py-4 mono-label hover:text-signal"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#pricing"
              onClick={() => setOpen(false)}
              className="btn-signal mt-4 justify-center"
            >
              Install
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
