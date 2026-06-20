import { useState } from "react"
import { Menu, X, Sprout } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [open, setOpen] = useState(false)

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-3 max-w-6xl px-4 sm:px-6">
        <nav className="sketch-box shadow-stamp flex items-center justify-between bg-paper px-4 py-3 sm:px-6">
          {/* Brand */}
          <button
            onClick={() => go("#top")}
            className="flex items-center gap-2 font-display text-xl font-extrabold tracking-tight text-marker sm:text-2xl"
          >
            <span className="grid size-8 place-items-center border-[2.5px] border-marker bg-ink text-paper rot-2">
              <Sprout className="size-4" />
            </span>
            Evergreen
          </button>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((l, i) => (
              <button
                key={l.label}
                onClick={() => go(l.href)}
                className={cn(
                  "relative px-3 py-2 font-mono-raw text-sm text-pencil transition-none hover:text-marker",
                  i === 1 && "font-bold text-marker"
                )}
              >
                {l.label}
                {i === 1 && (
                  <span className="absolute -bottom-0.5 left-2 right-2 h-1 -rotate-1 bg-clay" />
                )}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <button
            onClick={() => go("#reach")}
            className="press-ink raw-btn hidden border-[2.5px] border-marker bg-ink px-5 py-2.5 font-mono-raw text-sm font-bold text-paper shadow-stamp md:inline-flex"
          >
            Get Started →
          </button>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="press grid size-10 place-items-center border-[2.5px] border-marker bg-paper shadow-stamp md:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {/* Mobile dropdown */}
        {open && (
          <div className="sketch-box-2 shadow-stamp mt-2 bg-paper p-4 md:hidden">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((l) => (
                <button
                  key={l.label}
                  onClick={() => go(l.href)}
                  className="border-b-2 border-dashed border-pencil/30 px-2 py-3 text-left font-mono-raw text-base text-marker"
                >
                  {l.label}
                </button>
              ))}
              <button
                onClick={() => go("#reach")}
                className="press-ink raw-btn mt-3 border-[2.5px] border-marker bg-ink px-5 py-3 font-mono-raw text-sm font-bold text-paper shadow-stamp"
              >
                Get Started →
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
