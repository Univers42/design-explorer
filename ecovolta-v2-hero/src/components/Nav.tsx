import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { Logo } from "./Logo"
import { TapButton } from "./TapButton"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "Product", href: "#product" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "Customers", href: "#customers" },
  { label: "Docs", href: "#faq" },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5">
      <nav
        className={cn(
          "mx-auto flex max-w-[1110px] items-center justify-between rounded-2xl px-3 py-2 transition-all duration-200 sm:px-4",
          scrolled
            ? "border border-line bg-white/80 shadow-[0_8px_30px_rgba(16,24,32,0.08)] backdrop-blur-xl"
            : "border border-transparent bg-white/40 backdrop-blur-md"
        )}
      >
        {/* logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="group flex items-center gap-1.5 rounded-xl px-1.5 py-1"
        >
          <span className="transition-transform duration-150 group-hover:rotate-[8deg] group-hover:scale-110">
            <Logo />
          </span>
          <span
            className="text-[26px] leading-none text-ink"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            closer
          </span>
        </a>

        {/* center links */}
        <ul className="hidden items-center gap-4 md:flex lg:gap-[26px]">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className="group relative px-0.5 py-1 text-[17px] text-ink-soft/80 transition-colors duration-100 hover:text-ink"
                style={{ fontFamily: "var(--font-sans)", fontWeight: 500 }}
              >
                {l.label}
                {/* underline grows from center on hover (micro-interaction) */}
                <span className="absolute -bottom-0.5 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-accent transition-all duration-150 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* right actions */}
        <div className="flex items-center gap-2">
          <TapButton
            onClick={() => go("#pricing")}
            className="btn-light hidden h-[46px] w-[108px] items-center justify-center rounded-xl text-[17px] sm:inline-flex"
            style={{ fontFamily: "var(--font-ui)", fontWeight: 500 }}
          >
            Login
          </TapButton>
          <TapButton
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="btn-light flex h-[46px] w-[46px] items-center justify-center rounded-xl md:hidden"
          >
            <span className="relative block h-5 w-5">
              <Menu
                className={cn(
                  "absolute inset-0 size-5 transition-all duration-150",
                  open ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                )}
              />
              <X
                className={cn(
                  "absolute inset-0 size-5 transition-all duration-150",
                  open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
                )}
              />
            </span>
          </TapButton>
        </div>
      </nav>

      {/* mobile sheet */}
      <div
        className={cn(
          "mx-auto mt-2 max-w-[1110px] origin-top overflow-hidden rounded-2xl border border-line bg-white/95 shadow-[0_8px_30px_rgba(16,24,32,0.12)] backdrop-blur-xl transition-all duration-200 md:hidden",
          open ? "max-h-96 opacity-100" : "pointer-events-none max-h-0 opacity-0"
        )}
      >
        <ul className="flex flex-col p-2">
          {LINKS.map((l, i) => (
            <li key={l.href}>
              <button
                onClick={() => go(l.href)}
                className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-[17px] text-ink-soft transition-colors duration-100 hover:bg-bg active:scale-[0.99]"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 500,
                  transitionDelay: open ? `${i * 20}ms` : "0ms",
                }}
              >
                {l.label}
              </button>
            </li>
          ))}
          <li className="p-1">
            <button
              onClick={() => go("#pricing")}
              className="btn-dark h-12 w-full rounded-xl text-[16px]"
              style={{ fontFamily: "var(--font-ui)", fontWeight: 500 }}
            >
              Get started
            </button>
          </li>
        </ul>
      </div>
    </header>
  )
}
