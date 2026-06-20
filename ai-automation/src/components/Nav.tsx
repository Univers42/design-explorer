import { useEffect, useState } from "react"
import { Command, Menu, X } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { NAV_LINKS, NAV_RIGHT } from "@/data"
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
    <FadeUp
      as="nav"
      delay={0}
      duration={0.6}
      y={-16}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "ai-glass border-b border-[--color-line-strong]" : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        {/* brand */}
        <button
          onClick={() => go("#main")}
          className="group flex cursor-pointer items-center gap-2.5"
          aria-label="COGNITRA home"
        >
          <span className="grid h-7 w-7 place-items-center rounded-[9px] bg-[--color-ai] text-white shadow-[0_8px_24px_-8px_rgba(99,102,241,0.9)]">
            <Command className="size-4" strokeWidth={2.2} />
          </span>
          <span className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-[--color-ink]">
            Cognitra
          </span>
        </button>

        {/* center links */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l, i) => (
            <FadeUp as="a" key={l.label} delay={0.05 + i * 0.05} y={-8}>
              <a
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className="cursor-pointer font-mono text-[11px] uppercase tracking-[0.16em] text-[--color-muted] transition-colors hover:text-[--color-ink]"
              >
                {l.label}
              </a>
            </FadeUp>
          ))}
        </div>

        {/* right */}
        <div className="hidden items-center gap-6 md:flex">
          {NAV_RIGHT.map((l, i) => (
            <FadeUp as="a" key={l.label} delay={0.3 + i * 0.05} y={-8}>
              <a
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className="cursor-pointer font-mono text-[11px] uppercase tracking-[0.16em] text-[--color-muted] transition-colors hover:text-[--color-ink]"
              >
                {l.label}
              </a>
            </FadeUp>
          ))}
          <button
            onClick={() => go("#connect")}
            className="cursor-pointer rounded-full bg-[--color-ai] px-5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-transform hover:scale-[1.03] active:scale-95"
          >
            Book a call!
          </button>
        </div>

        {/* mobile toggle */}
        <button
          onClick={() => setOpen((o) => !o)}
          className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg border border-[--color-line-strong] text-[--color-ink] md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* mobile drawer */}
      {open && (
        <div className="ai-glass border-t border-[--color-line] px-5 py-5 md:hidden">
          <div className="flex flex-col gap-1">
            {[...NAV_LINKS, ...NAV_RIGHT].map((l) => (
              <button
                key={l.label}
                onClick={() => go(l.href)}
                className="cursor-pointer rounded-lg px-3 py-3 text-left font-mono text-sm uppercase tracking-[0.12em] text-[--color-muted] hover:bg-white/5 hover:text-[--color-ink]"
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => go("#connect")}
              className="mt-2 cursor-pointer rounded-full bg-[--color-ai] px-5 py-3 font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-white"
            >
              Book a call!
            </button>
          </div>
        </div>
      )}
    </FadeUp>
  )
}
