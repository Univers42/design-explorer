import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { navLinks } from "@/data"
import { Mark } from "@/components/Mark"
import { cn } from "@/lib/utils"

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
        "fixed inset-x-0 top-0 z-50 transition-all duration-700",
        scrolled
          ? "border-b border-[var(--border)] bg-[rgba(28,23,20,0.86)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-[78px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="flex items-center gap-3"
        >
          <Mark className="h-9 w-9" />
          <span className="font-label text-lg font-semibold tracking-[0.22em] text-[var(--fg)]">
            FINLYTIC
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <button
                onClick={() => go(l.href)}
                className="cursor-pointer rounded-sm px-4 py-2 font-label text-xs uppercase tracking-[0.18em] text-[var(--muted-fg)] transition-colors duration-300 hover:text-[var(--accent-brass)]"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            onClick={() => go("#correspond")}
            className="cursor-pointer rounded-sm px-4 py-2 font-label text-xs uppercase tracking-[0.16em] text-[var(--fg)] transition-colors duration-300 hover:text-[var(--accent-brass)]"
          >
            Sign In
          </button>
          <button
            onClick={() => go("#tuition")}
            className="btn-brass cursor-pointer rounded-sm px-5 py-2.5 text-xs uppercase"
          >
            Enrol
          </button>
        </div>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="cursor-pointer rounded-sm border border-[var(--border)] p-2 text-[var(--fg)] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-[var(--border)] bg-[rgba(28,23,20,0.97)] px-5 py-4 backdrop-blur-md lg:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <button
                  onClick={() => go(l.href)}
                  className="w-full cursor-pointer rounded-sm px-3 py-3 text-left font-label text-sm uppercase tracking-[0.16em] text-[var(--fg)] transition-colors hover:text-[var(--accent-brass)]"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
          <button
            onClick={() => go("#tuition")}
            className="btn-brass mt-3 w-full cursor-pointer rounded-sm px-5 py-3 text-sm uppercase"
          >
            Enrol Now
          </button>
        </div>
      )}
    </header>
  )
}
