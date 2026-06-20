import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-[1.25rem] px-4 py-3 transition-all duration-300 sm:px-5",
          scrolled ? "soft-raised" : ""
        )}
        style={
          scrolled
            ? { background: "rgba(231,236,245,0.82)", backdropFilter: "blur(10px)" }
            : undefined
        }
      >
        <a href="#top" className="flex items-center gap-2.5 rounded-xl">
          <span
            className="grid size-9 place-items-center rounded-2xl text-white"
            style={{
              background: "linear-gradient(145deg,#5b7cfa,#9b7cff)",
              boxShadow:
                "4px 4px 9px rgba(120,135,170,0.45), -3px -3px 8px rgba(255,255,255,0.9), inset 0 1px 0 rgba(255,255,255,0.5)",
            }}
          >
            <span className="font-display text-lg font-extrabold">N</span>
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-ink">
            Nimbus
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-xl px-3.5 py-2 text-sm font-semibold text-ink-soft transition-colors duration-200 hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="btn-soft btn-primary hidden px-5 py-2.5 text-sm md:inline-flex"
          >
            Get started
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="btn-soft btn-ghost size-10 md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-auto mt-3 max-w-6xl soft-raised p-3 md:hidden">
          <div className="flex flex-col">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-ink-soft transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn-soft btn-primary mt-2 px-5 py-3 text-sm"
            >
              Get started
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
