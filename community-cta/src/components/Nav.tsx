import { useEffect, useState } from "react"
import { Orbit, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "Why Orbit", href: "#why" },
  { label: "Inside", href: "#inside" },
  { label: "Members", href: "#members" },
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

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-300 sm:px-8",
          scrolled
            ? "mt-3 rounded-2xl border border-white/12 bg-ink/70 py-2.5 backdrop-blur-xl"
            : "mt-0 border border-transparent py-4"
        )}
        style={
          scrolled
            ? { boxShadow: "0 18px 40px -24px rgba(0,0,0,0.7)" }
            : undefined
        }
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 text-white"
          aria-label="Orbit home"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground cta-glow">
            <Orbit className="size-5" />
          </span>
          <span className="text-lg font-extrabold tracking-hero">Orbit</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#login"
            className="text-sm font-medium text-white/70 transition-colors hover:text-white"
          >
            Sign in
          </a>
          <a
            href="#join"
            className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.04] cta-glow"
          >
            Join now
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid size-10 cursor-pointer place-items-center rounded-xl border border-white/15 text-white md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="mx-4 mt-2 rounded-2xl border border-white/12 bg-ink/95 p-4 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/80 hover:bg-white/10"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#join"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-xl bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground cta-glow"
            >
              Join now
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
