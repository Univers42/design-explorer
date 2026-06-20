import { useEffect, useState } from "react"
import { Menu, X, HeartPulse } from "lucide-react"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Team", href: "#team" },
  { label: "Membership", href: "#membership" },
  { label: "Resources", href: "#resources" },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6">
        <nav
          className={cn(
            "flex items-center justify-between rounded-2xl px-4 py-3 transition-soft sm:px-6",
            scrolled ? "soft-raised" : "soft-flat"
          )}
        >
          {/* Logo */}
          <a href="#home" className="group flex items-center gap-2.5 rounded-xl">
            <span className="grid size-10 place-items-center rounded-xl soft-raised-sm transition-soft">
              <HeartPulse className="size-5 text-soft-blue" strokeWidth={2.25} />
            </span>
            <span className="font-serif text-2xl font-semibold tracking-tight text-ink">
              Vitara
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-xl px-3.5 py-2 text-sm font-medium text-ink-soft transition-soft hover:bg-surface-2 hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="hidden items-center gap-2 md:flex">
            <a
              href="#login"
              className="rounded-xl px-3.5 py-2 text-sm font-semibold text-ink-soft transition-soft hover:text-ink"
            >
              Login
            </a>
            <a
              href="#membership"
              className="soft-raised-sm soft-press cursor-pointer rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-soft hover:brightness-110"
              style={{ background: "linear-gradient(145deg,#33425a,#283447)" }}
            >
              Sign up
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="soft-raised-sm soft-press grid size-10 cursor-pointer place-items-center rounded-xl text-ink transition-soft md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>

        {/* Mobile panel */}
        {open && (
          <div className="soft-raised mt-2 rounded-2xl p-3 md:hidden">
            <ul className="flex flex-col gap-1">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm font-medium text-ink-soft transition-soft hover:bg-surface-2 hover:text-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="mt-1 flex gap-2 px-1">
                <a
                  href="#login"
                  onClick={() => setOpen(false)}
                  className="soft-flat flex-1 rounded-xl px-4 py-3 text-center text-sm font-semibold text-ink"
                >
                  Login
                </a>
                <a
                  href="#membership"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-xl px-4 py-3 text-center text-sm font-semibold text-primary-foreground"
                  style={{ background: "linear-gradient(145deg,#33425a,#283447)" }}
                >
                  Sign up
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  )
}
