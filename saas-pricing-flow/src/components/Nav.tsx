import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { Shield, Menu, Close } from "./Icons"

const links = [
  { href: "#pricing", label: "Pricing" },
  { href: "#trust", label: "Security" },
  { href: "#proof", label: "Customers" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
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

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-[var(--color-line)] bg-[rgba(248,250,252,0.85)] backdrop-blur-xl"
          : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-[var(--color-navy)] text-white shadow-[var(--shadow-2)]">
            <Shield width={18} height={18} className="text-[var(--color-gold-bright)]" />
          </span>
          <span className="font-[var(--font-display)] text-[1.35rem] font-600 tracking-tight text-[var(--color-navy)]">
            Forma<span className="text-[var(--color-brand)]">AI</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3.5 py-2 font-[var(--font-sans)] text-[0.9rem] font-500 text-[var(--color-muted)] transition-colors hover:bg-[var(--color-paper-2)] hover:text-[var(--color-navy)]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#contact"
            className="font-[var(--font-sans)] text-[0.9rem] font-600 text-[var(--color-navy)] hover:text-[var(--color-brand)]"
          >
            Sign in
          </a>
          <a href="#pricing" className="btn-primary h-11 px-5 text-[0.9rem]">
            Get started
          </a>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-[var(--color-line)] bg-white text-[var(--color-navy)] shadow-[var(--shadow-1)] md:hidden"
        >
          <Menu />
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-50 md:hidden",
          open ? "pointer-events-auto" : "pointer-events-none"
        )}
        aria-hidden={!open}
      >
        <div
          className={cn(
            "absolute inset-0 bg-[rgba(15,23,42,0.45)] transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setOpen(false)}
        />
        <div
          className={cn(
            "absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col gap-2 bg-[var(--color-paper)] p-6 shadow-2xl transition-transform duration-300",
            open ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="font-[var(--font-display)] text-xl font-600 text-[var(--color-navy)]">
              Menu
            </span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="grid h-9 w-9 place-items-center rounded-full border border-[var(--color-line)] bg-white text-[var(--color-navy)]"
            >
              <Close />
            </button>
          </div>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 font-[var(--font-sans)] text-base font-500 text-[var(--color-navy)] transition-colors hover:bg-[var(--color-paper-2)]"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#pricing"
            onClick={() => setOpen(false)}
            className="btn-primary mt-3 w-full"
          >
            Get started
          </a>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="btn-ghost w-full"
          >
            Sign in
          </a>
        </div>
      </div>
    </header>
  )
}
