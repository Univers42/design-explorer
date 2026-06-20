import { useEffect, useState } from "react"
import { ChevronDown, Menu, X } from "lucide-react"
import { navLinks } from "@/data"
import { PillButton } from "./PillButton"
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

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-[rgba(255,113,206,0.22)] bg-[#0a0014]/80 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-[20px] md:px-[120px]">
        {/* Left: wordmark + links */}
        <div className="flex items-center gap-[30px]">
          <a
            href="#top"
            className="font-display text-[20px] font-extrabold tracking-[0.18em] text-white"
            aria-label="EOS home"
          >
            <span className="text-sunset">EOS</span>
            <span className="ml-1 align-super font-mono text-[18px] text-[var(--color-vapor-cyan)] glow-cyan">
              //
            </span>
          </a>
          <ul className="hidden items-center gap-[30px] md:flex">
            {navLinks.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="flex items-center gap-[14px] text-[14px] font-medium text-white/90 transition-colors hover:text-[var(--color-vapor-cyan)]"
                >
                  {l.label}
                  <ChevronDown className="h-[14px] w-[14px]" strokeWidth={2} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: waitlist pill + mobile toggle */}
        <div className="flex items-center gap-3">
          <PillButton href="#waitlist" tone="dark" className="hidden sm:inline-flex">
            Join Waitlist
          </PillButton>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[rgba(1,205,254,0.4)] text-white md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-[rgba(255,113,206,0.22)] bg-[#0a0014]/95 px-6 py-5 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between text-base font-medium text-white/90"
                >
                  {l.label}
                  <ChevronDown className="h-4 w-4" />
                </a>
              </li>
            ))}
            <li className="pt-2">
              <PillButton
                href="#waitlist"
                tone="light"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                Join Waitlist
              </PillButton>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
