import { useEffect, useState } from "react"
import { ArrowRight, Menu, X } from "lucide-react"
import { Logo } from "./Logo"

const links = [
  { label: "Our Team", href: "#team" },
  { label: "Solutions", href: "#features" },
  { label: "Showcase", href: "#showcase" },
  { label: "News", href: "#faq" },
]

export function Nav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-10">
        <div className="relative flex items-center justify-between py-5">
          <Logo />

          {/* center nav (desktop) */}
          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 lg:flex">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-sm font-medium text-ink-soft opacity-70 transition hover:opacity-100"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA (desktop) */}
          <a
            href="#contact"
            className="neu-accent group hidden cursor-pointer items-center gap-2 rounded-pill py-[6px] pr-4 pl-[6px] text-[13px] font-medium lg:inline-flex"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-white/95 text-violet-deep">
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
            Let's Connect
          </a>

          {/* hamburger (mobile) */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="neu-raised-sm neu-press grid h-11 w-11 cursor-pointer place-items-center rounded-[14px] text-ink lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {/* dashed sculpted divider */}
        <div
          className="h-px w-full"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(91,100,115,0.25) 2px, transparent 2px)",
            backgroundSize: "7px 1px",
          }}
        />
      </div>

      {/* mobile overlay */}
      <div
        className="fixed inset-0 z-40 flex flex-col bg-clay px-6 pt-28 transition-transform duration-500 lg:hidden"
        style={{
          transform: open ? "translateX(0)" : "translateX(100%)",
          transitionTimingFunction: "cubic-bezier(0.77,0,0.175,1)",
        }}
        aria-hidden={!open}
      >
        <nav className="flex flex-col">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-[rgba(91,100,115,0.15)] py-5 text-[34px] font-extrabold tracking-[-1.5px] text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="neu-accent group mt-8 inline-flex cursor-pointer items-center gap-3 self-start rounded-pill py-2 pr-6 pl-2 text-base font-medium"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white/95 text-violet-deep">
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
          Let's Connect
        </a>
      </div>
    </header>
  )
}
