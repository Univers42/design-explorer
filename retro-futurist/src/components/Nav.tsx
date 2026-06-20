import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const links = [
  { label: "Work", href: "#work" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "A.R.I.A", href: "#aria" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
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

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        className={cn(
          "flex items-center justify-between px-5 py-4 transition-all duration-300 sm:px-8 sm:py-5",
          scrolled
            ? "border-b border-white/10 bg-[#05010f]/80 backdrop-blur-md"
            : "border-b border-transparent"
        )}
      >
        {/* Logo */}
        <a
          href="#top"
          className="group flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <span className="font-display text-[21px] font-bold tracking-tight text-foreground sm:text-[26px]">
            Mainframe
            <span className="neon-magenta">®</span>
          </span>
          <span
            aria-hidden
            className="select-none text-[25px] text-cyan transition-transform duration-500 group-hover:rotate-90 sm:text-[30px]"
            style={{ letterSpacing: "-0.02em" }}
          >
            ✳︎
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3 py-1.5 font-mono text-sm uppercase tracking-wider text-foreground/65 transition-colors hover:text-cyan"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden cursor-pointer rounded-full border border-magenta/50 bg-magenta/10 px-5 py-2 font-mono text-sm uppercase tracking-wider text-foreground transition-all hover:glow-magenta hover:bg-magenta/20 md:inline-flex"
        >
          Get in touch
        </a>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex cursor-pointer flex-col gap-[5px] p-2 md:hidden"
        >
          <span
            className={cn(
              "h-[2px] w-6 bg-foreground transition-all duration-300",
              open && "translate-y-[7px] rotate-45"
            )}
          />
          <span
            className={cn(
              "h-[2px] w-6 bg-foreground transition-all duration-300",
              open && "opacity-0"
            )}
          />
          <span
            className={cn(
              "h-[2px] w-6 bg-foreground transition-all duration-300",
              open && "-translate-y-[7px] -rotate-45"
            )}
          />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col justify-center gap-8 bg-[#05010f]/96 px-8 backdrop-blur-md transition-opacity duration-300 md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="font-display text-[32px] font-medium text-foreground transition-colors hover:text-cyan"
          >
            {l.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="w-fit cursor-pointer font-mono text-lg uppercase tracking-wider text-magenta underline underline-offset-4"
        >
          Get in touch
        </a>
      </div>
    </header>
  )
}
