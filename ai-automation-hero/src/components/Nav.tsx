import { useEffect, useState } from "react"
import { Menu, X, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

const links = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-200",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <nav
          className={cn(
            "flex items-center justify-between gap-4 rounded-2xl bg-background px-4 py-3 mBorder mShadow-sm",
            scrolled && "mShadow"
          )}
        >
          <a href="#top" className="flex items-center gap-2 cursor-pointer">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-pink mBorder-2 text-ink">
              <Zap className="h-5 w-5" strokeWidth={2.5} />
            </span>
            <span className="font-display text-lg font-bold text-ink">
              AI&nbsp;Automation&nbsp;<span className="text-purple">Hero</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="cursor-pointer rounded-lg px-3 py-2 text-sm font-extrabold text-ink transition-colors hover:bg-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <a
              href="#contact"
              className="mPress inline-flex cursor-pointer items-center gap-2 rounded-xl bg-teal px-4 py-2 text-sm font-extrabold text-ink mBorder-2 mShadow-sm"
            >
              Book a free call
            </a>
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-xl bg-yellow text-ink mBorder-2 mShadow-sm md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
          >
            {open ? <X className="h-5 w-5" strokeWidth={2.5} /> : <Menu className="h-5 w-5" strokeWidth={2.5} />}
          </button>
        </nav>

        {open && (
          <div className="mt-2 rounded-2xl bg-background p-3 mBorder mShadow md:hidden">
            <ul className="flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block cursor-pointer rounded-lg px-3 py-3 text-base font-extrabold text-ink hover:bg-yellow"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-1 block cursor-pointer rounded-lg bg-teal px-3 py-3 text-center text-base font-extrabold text-ink mBorder-2"
                >
                  Book a free call
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  )
}
