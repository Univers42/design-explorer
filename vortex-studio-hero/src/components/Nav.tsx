import { useEffect, useState } from "react"
import { Menu, X, Box } from "lucide-react"
import { cn } from "@/lib/utils"

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#process", label: "Process" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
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
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={cn(
          "perspective-stage flex w-full max-w-5xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:px-6",
          scrolled ? "panel-glass" : "border border-transparent bg-transparent"
        )}
      >
        <a href="#top" className="group flex items-center gap-2.5 cursor-pointer">
          <span className="surface-extruded ring-emboss flex size-9 items-center justify-center rounded-xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:[transform:rotateY(18deg)]">
            <Box className="size-5 text-gold" strokeWidth={1.6} />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-silver-bright">
            Vortex<span className="text-gold-leaf"> Studio</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm text-fog transition-colors duration-300 hover:text-silver-bright cursor-pointer"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="shadow-gold hidden items-center rounded-full bg-gradient-to-b from-gold to-gold-deep px-5 py-2.5 text-sm font-semibold text-[#1a1300] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 sm:inline-flex cursor-pointer"
          >
            Start a chat
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="surface-extruded flex size-9 items-center justify-center rounded-xl text-silver-bright md:hidden cursor-pointer"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="panel-glass absolute inset-x-4 top-[4.75rem] z-50 rounded-2xl p-2 md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-sm text-fog transition-colors hover:bg-navy-600 hover:text-silver-bright cursor-pointer"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-1 block rounded-xl bg-gradient-to-b from-gold to-gold-deep px-4 py-3 text-center text-sm font-semibold text-[#1a1300] cursor-pointer"
          >
            Start a chat
          </a>
        </div>
      )}
    </header>
  )
}
