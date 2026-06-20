import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { MASTHEAD, NAV } from "@/data"
import { cn } from "@/lib/utils"

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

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
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-paper/90 backdrop-blur transition-shadow",
        scrolled ? "border-ink/15 shadow-[0_1px_0_rgba(20,17,15,0.08)]" : "border-rule"
      )}
    >
      {/* Folio strip */}
      <div className="border-b border-rule/70">
        <div className="mx-auto flex w-[92%] max-w-[1320px] items-center justify-between py-1.5">
          <span className="label-mono text-ink-faint">{MASTHEAD.dateline}</span>
          <span className="label-mono text-ink-faint">
            {MASTHEAD.edition} · {MASTHEAD.issue}
          </span>
        </div>
      </div>

      <nav className="mx-auto flex w-[92%] max-w-[1320px] items-center justify-between gap-6 py-3.5">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="font-serif text-2xl tracking-[-0.02em] text-ink leading-none cursor-pointer"
          style={{ fontWeight: 700 }}
        >
          {MASTHEAD.name}
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {NAV.map((item) => (
            <li key={item.href}>
              <button
                onClick={() => go(item.href)}
                className="ed-link label-mono text-ink/80 hover:text-ink cursor-pointer"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <button
            onClick={() => go("#letters")}
            className="cursor-pointer border-2 border-ink bg-ink px-4 py-2 label-mono text-paper transition-colors hover:bg-vermillion hover:border-vermillion focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
          >
            Subscribe
          </button>
        </div>

        <button
          className="cursor-pointer p-1 text-ink md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-rule bg-paper md:hidden">
          <ul className="mx-auto flex w-[92%] max-w-[1320px] flex-col py-2">
            {NAV.map((item) => (
              <li key={item.href} className="border-b border-rule/60 last:border-0">
                <button
                  onClick={() => go(item.href)}
                  className="w-full py-3 text-left label-mono text-ink/80 hover:text-ink cursor-pointer"
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li className="pt-3">
              <button
                onClick={() => go("#letters")}
                className="w-full cursor-pointer border-2 border-ink bg-ink px-4 py-2.5 label-mono text-paper"
              >
                Subscribe
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
