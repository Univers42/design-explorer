import { useState } from "react"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Instructors", href: "#instructors" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Journal", href: "#journal" },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        {/* logo: pressed ink circle = e-ink "page indicator" */}
        <a href="#top" className="group flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-ink">
            <span className="h-3 w-3 rounded-full bg-ink transition-none group-hover:scale-90" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-ink">
            DesignPro
          </span>
        </a>

        {/* desktop nav — sits in a paper pill with an ink hairline */}
        <nav className="hidden items-center gap-1 rounded-full border border-rule bg-paper/80 px-2 py-1.5 backdrop-blur-[2px] lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="rounded-full px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-pencil transition-none hover:bg-ink hover:text-paper"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#apply"
            className="ml-1 flex items-center gap-1 rounded-full bg-ink px-3.5 py-1.5 font-mono text-xs uppercase tracking-widest text-paper transition-none hover:bg-stamp"
          >
            Contact
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </nav>

        {/* mobile toggle */}
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-sheet border border-rule bg-paper text-ink lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* mobile sheet */}
      <div
        className={cn(
          "mx-4 overflow-hidden border border-rule bg-paper lg:hidden",
          open ? "max-h-[28rem]" : "max-h-0 border-transparent"
        )}
        style={{ transition: "none" }}
      >
        <nav className="flex flex-col divide-y divide-[var(--color-rule-soft)]">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-5 py-3.5 font-display text-base text-ink hover:bg-paper-2"
            >
              {l.label}
              <span className="label">↗</span>
            </a>
          ))}
          <a
            href="#apply"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between bg-ink px-5 py-4 font-mono text-xs uppercase tracking-widest text-paper"
          >
            Contact us
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </nav>
      </div>
    </header>
  )
}
