import { useState } from "react"
import { Menu, X } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

function scrollTo(href: string) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
}

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="absolute inset-x-0 top-0 z-50 px-6 pt-6 md:px-12 lg:px-16">
      <nav className="liquid-glass flex items-center justify-between rounded-xl px-4 py-2">
        {/* Logo — marker scrawl */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="group flex cursor-pointer items-center gap-2"
        >
          <span className="font-hand text-2xl font-bold tracking-tight text-paper">VEX</span>
          <span className="hidden font-mono text-[10px] uppercase tracking-widest text-kraft sm:inline">
            /ventures
          </span>
        </a>

        {/* Center links */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault()
                scrollTo(l.href)
              }}
              className="cursor-pointer font-mono text-sm text-paper/90 transition-colors hover:text-kraft"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              scrollTo("#contact")
            }}
            className="hidden cursor-pointer rounded-lg border-2 border-paper bg-paper px-5 py-2 font-mono text-sm font-bold text-marker transition-transform hover:-translate-y-0.5 sm:inline-block"
          >
            Start a Chat
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex cursor-pointer items-center justify-center rounded-lg border-2 border-paper/40 p-2 text-paper md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* mobile sheet */}
      <div
        className={cn(
          "ink-box shadow-marker mt-3 origin-top overflow-hidden bg-paper transition-all md:hidden",
          open ? "max-h-96 opacity-100" : "pointer-events-none max-h-0 border-transparent opacity-0 shadow-none"
        )}
      >
        <div className="flex flex-col gap-1 p-4">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault()
                scrollTo(l.href)
                setOpen(false)
              }}
              className="cursor-pointer rounded-md px-2 py-2 font-mono text-base text-marker hover:bg-paper-2"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              scrollTo("#contact")
              setOpen(false)
            }}
            className="mt-2 cursor-pointer rounded-lg bg-marker px-4 py-3 text-center font-mono text-sm font-bold text-paper"
          >
            Start a Chat
          </a>
        </div>
      </div>
    </header>
  )
}
