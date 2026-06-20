import { useEffect, useState } from "react"
import { Globe, Leaf, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "Renewables", href: "#features" },
  { label: "Strategies", href: "#process" },
  { label: "Photovoltaic", href: "#showcase" },
  { label: "Charging", href: "#stats" },
  { label: "Packages", href: "#pricing" },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-cream/85 backdrop-blur-md shadow-soft border-b border-border"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8 md:py-5">
        {/* Left: logo + language */}
        <div className="flex items-center gap-4">
          <a href="#home" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-leaf bg-olive text-primary-foreground shadow-soft">
              <Leaf className="h-4 w-4" />
            </span>
            <span className="font-serif text-lg font-semibold text-bark md:text-xl">
              EcoVolta
            </span>
          </a>
          <button
            type="button"
            className="hidden items-center gap-1 rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground sm:flex cursor-pointer"
          >
            <Globe className="h-4 w-4" />
            <span>En</span>
          </button>
        </div>

        {/* Center: links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: actions */}
        <div className="flex items-center gap-2 md:gap-3">
          <a
            href="#contact"
            className="hidden rounded-full border border-bark/20 px-4 py-2 text-sm font-medium text-bark transition-colors hover:bg-sand-soft sm:inline-flex md:px-6 md:py-2.5"
          >
            Sign In
          </a>
          <a
            href="#contact"
            className="rounded-full bg-bark px-4 py-2 text-sm font-medium text-cream transition-transform hover:-translate-y-0.5 md:px-6 md:py-2.5"
          >
            Clean Energy
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-border text-bark lg:hidden cursor-pointer"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-border bg-cream/95 px-4 py-4 backdrop-blur-md lg:hidden">
          <ul className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-leaf px-3 py-3 text-base text-bark transition-colors hover:bg-sand-soft"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 block rounded-full bg-olive px-3 py-3 text-center text-base font-medium text-primary-foreground"
              >
                Sign In
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
