import { useEffect, useState } from "react"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { nav } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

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
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-[520ms] sm:px-6",
          scrolled ? "glass-strong iridescent-rim" : "bg-transparent"
        )}
      >
        {/* logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            go("#top")
          }}
          className="flex cursor-pointer items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-white"
        >
          <span className="grid size-7 place-items-center rounded-full bg-white text-[var(--hot)]">
            ✦
          </span>
          Olivia
        </a>

        {/* center links (desktop) */}
        <ul className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(item.href)
                }}
                className="cursor-pointer text-xs font-medium uppercase tracking-widest text-white/90 transition-opacity duration-300 hover:opacity-70"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* right CTA (desktop) */}
        <div className="hidden items-center gap-3 md:flex">
          <span className="text-xs font-medium uppercase tracking-widest text-white/90">
            Hire me
          </span>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              go("#contact")
            }}
            aria-label="Hire me"
            className="group grid size-10 cursor-pointer place-items-center rounded-full border border-white/70 text-white transition-all duration-[420ms] hover:bg-white hover:text-[var(--hot)]"
          >
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
          </a>
        </div>

        {/* mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/50 text-white md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {/* mobile sheet */}
      {open && (
        <div className="glass-strong iridescent-rim mx-auto mt-3 max-w-6xl rounded-3xl p-5 md:hidden">
          <ul className="flex flex-col gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    go(item.href)
                  }}
                  className="block cursor-pointer rounded-xl px-3 py-3 text-sm font-medium uppercase tracking-widest text-white/90 transition hover:bg-white/10"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  go("#contact")
                }}
                className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold uppercase tracking-widest text-[var(--hot)]"
              >
                Hire me <ArrowUpRight className="size-4" />
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
