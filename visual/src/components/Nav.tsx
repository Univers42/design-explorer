import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

function LogoMark() {
  // three blocks that slide on hover — a tiny kinetic wordmark
  return (
    <svg width="44" height="26" viewBox="0 0 44 26" aria-hidden className="overflow-visible">
      <rect x="0" y="3" width="14" height="20" rx="0" className="fill-paper transition-transform duration-300 group-hover:-translate-y-1" />
      <rect x="16" y="3" width="12" height="20" rx="0" className="fill-accent transition-transform duration-300 group-hover:translate-y-1" />
      <rect x="30" y="3" width="14" height="20" rx="0" className="fill-paper transition-transform duration-300 group-hover:-translate-y-1" />
    </svg>
  )
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled ? "border-b border-line bg-ink/85 backdrop-blur-md" : "border-b border-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" onClick={(e) => { e.preventDefault(); go("#top") }} className="group flex cursor-pointer items-center gap-3">
          <LogoMark />
          <span className="font-display text-lg font-bold tracking-[0.18em]">VISUAL</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => { e.preventDefault(); go(l.href) }}
                className="label cursor-pointer text-paper/80 transition-colors hover:text-accent"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          onClick={(e) => { e.preventDefault(); go("#contact") }}
          className="hidden cursor-pointer items-center gap-2 border-2 border-paper bg-accent px-5 py-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-ink transition-transform hover:-translate-y-0.5 md:inline-flex"
        >
          Start a project
        </a>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
          className="cursor-pointer border-2 border-line p-2 text-paper md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-line bg-ink/95 px-5 pb-6 pt-2 backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => { e.preventDefault(); go(l.href) }}
                  className="block cursor-pointer border-b border-line py-3 font-display text-xl font-bold uppercase tracking-tight hover:text-accent"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); go("#contact") }}
            className="mt-4 inline-flex w-full cursor-pointer items-center justify-center border-2 border-paper bg-accent px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-ink"
          >
            Start a project
          </a>
        </div>
      )}
    </header>
  )
}
