import { useEffect, useState } from "react"
import { Menu, X, Hexagon } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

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
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 ease-[var(--ease-emphasized)] sm:px-5",
          scrolled
            ? "bg-[var(--color-surface-container-high)]/90 md3-elev-2 backdrop-blur-xl"
            : "bg-[var(--color-surface-container)]/55 backdrop-blur-md"
        )}
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="md3-state flex cursor-pointer items-center gap-2.5 rounded-full pr-2 text-[var(--color-on-surface)]"
        >
          <span className="grid size-9 place-items-center rounded-full bg-[var(--color-primary)] text-[var(--color-on-primary)] md3-elev-1">
            <Hexagon className="size-5" strokeWidth={2.4} />
          </span>
          <span className="text-lg font-bold tracking-tight">Atria</span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="md3-state cursor-pointer rounded-full px-4 py-2 text-sm font-medium text-[var(--color-on-surface-variant)] transition-colors hover:text-[var(--color-on-surface)]"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="filled"
            className="hidden sm:inline-flex"
            onClick={() => go("#contact")}
          >
            Request a demo
          </Button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="md3-state grid size-10 cursor-pointer place-items-center rounded-full text-[var(--color-on-surface)] md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-[28px] bg-[var(--color-surface-container-high)] p-2 md3-elev-3 backdrop-blur-xl md:hidden">
          {NAV_LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="md3-state block w-full cursor-pointer rounded-full px-5 py-3.5 text-left text-[1.0625rem] font-medium text-[var(--color-on-surface)]"
            >
              {l.label}
            </button>
          ))}
          <Button
            variant="filled"
            className="mt-1 w-full"
            onClick={() => go("#contact")}
          >
            Request a demo
          </Button>
        </div>
      )}
    </header>
  )
}
