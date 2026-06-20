import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

function Logo() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="30"
      height="30"
      viewBox="0 0 256 256"
      fill="none"
      aria-hidden
    >
      <path
        d="M 256 64 L 256 128 L 192.5 128 L 160 95 L 128 64 L 96 95 L 63.5 128 L 64 128 L 128 192 L 128 256 L 64.5 256 L 32 223 L 0 192 L 0 64 L 64 0 L 192 0 Z M 256 192 L 256 256 L 192.5 256 L 160 223 L 128 192 L 128 128 L 192 128 Z"
        fill="url(#logo-grad)"
      />
      <defs>
        <linearGradient id="logo-grad" x1="0" y1="0" x2="256" y2="256">
          <stop offset="0" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export default function Nav() {
  const [active, setActive] = useState<string>(NAV_LINKS[0].label)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const offsets = NAV_LINKS.map((l) => {
        const el = document.querySelector(l.href)
        if (!el) return { label: l.label, top: Infinity }
        return { label: l.label, top: Math.abs(el.getBoundingClientRect().top - 120) }
      })
      offsets.sort((a, b) => a.top - b.top)
      setActive(offsets[0].label)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
      {/* Brand */}
      <a
        href="#hero"
        className="clay-soft flex cursor-pointer items-center gap-2.5 rounded-2xl px-3.5 py-2"
      >
        <Logo />
        <span className="font-display text-lg font-black tracking-tight text-clay-ink">
          Reveal<span className="text-clay-violet">Hero</span>
        </span>
      </a>

      {/* Desktop pill nav */}
      <div className="clay-inset absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full p-1.5 md:flex">
        {NAV_LINKS.map((l) => (
          <a
            key={l.label}
            href={l.href}
            onClick={() => setActive(l.label)}
            className={cn(
              "cursor-pointer rounded-full px-4 py-1.5 text-sm font-bold transition-all",
              active === l.label
                ? "clay-btn text-white"
                : "text-clay-muted hover:text-clay-violet"
            )}
          >
            {l.label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <a
          href="#plans"
          className="clay-btn hidden cursor-pointer rounded-2xl px-5 py-2.5 text-sm font-extrabold sm:inline-flex"
        >
          Get Reveal Hero
        </a>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="clay-soft flex size-11 cursor-pointer items-center justify-center rounded-2xl text-clay-violet md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile sheet */}
      {open && (
        <div className="clay clay-lg absolute right-5 top-20 flex w-56 flex-col gap-1 p-3 md:hidden">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => {
                setActive(l.label)
                setOpen(false)
              }}
              className={cn(
                "cursor-pointer rounded-2xl px-4 py-3 text-sm font-bold transition-all",
                active === l.label
                  ? "clay-btn text-white"
                  : "text-clay-ink hover:text-clay-violet"
              )}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#plans"
            onClick={() => setOpen(false)}
            className="clay-btn-pink clay-btn mt-1 cursor-pointer rounded-2xl px-4 py-3 text-center text-sm font-extrabold"
          >
            Get Reveal Hero
          </a>
        </div>
      )}
    </nav>
  )
}
