import { useEffect, useState } from "react"
import { Menu, X, Aperture } from "lucide-react"
import { cn } from "@/lib/utils"

const LINKS = [
  { id: "features", label: "Reel" },
  { id: "showcase", label: "Darkroom" },
  { id: "pricing", label: "Editions" },
  { id: "faq", label: "Field Notes" },
  { id: "contact", label: "Develop" },
]

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
}

export function NavBar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (id: string) => {
    setOpen(false)
    scrollTo(id)
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-ink/15 bg-cream/85 backdrop-blur-sm shadow-[0_8px_24px_-16px_rgba(28,18,8,0.6)]"
          : "border-b border-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        <button
          onClick={() => go("top")}
          className="group flex cursor-pointer items-center gap-2.5"
          aria-label="Nexora home"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-cream shadow-[var(--shadow-stamp)]">
            <Aperture className="h-5 w-5" />
          </span>
          <span className="font-display text-2xl leading-none tracking-tight text-ink">
            Nexora
          </span>
          <span className="hidden font-type text-[10px] uppercase tracking-[0.3em] text-rust sm:inline">
            Est. ’74
          </span>
        </button>

        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="cursor-pointer font-type text-xs uppercase tracking-[0.22em] text-ink-soft transition-colors hover:text-rust focus-visible:outline-none focus-visible:text-rust"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => go("contact")}
            className="stamp-btn cursor-pointer rounded-sm bg-rust px-4 py-2 font-type text-xs uppercase tracking-[0.2em] text-cream"
          >
            Start Nexora
          </button>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="grid h-10 w-10 cursor-pointer place-items-center rounded-sm border border-ink/25 text-ink md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-ink/15 bg-cream/95 px-5 pb-5 pt-2 md:hidden">
          <div className="flex flex-col">
            {LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="cursor-pointer border-b border-ink/10 py-3 text-left font-type text-sm uppercase tracking-[0.2em] text-ink-soft hover:text-rust"
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => go("contact")}
              className="stamp-btn mt-4 cursor-pointer rounded-sm bg-rust px-4 py-2.5 font-type text-xs uppercase tracking-[0.2em] text-cream"
            >
              Start Nexora
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
