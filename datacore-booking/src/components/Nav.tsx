import { useEffect, useState } from "react"
import { Menu, X, Grid2x2 } from "lucide-react"
import { navLinks } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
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
        scrolled ? "py-2" : "py-3 sm:py-4"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <nav
          className={cn(
            "flex items-center justify-between gap-4 rounded-2xl border px-4 py-2.5 transition-all duration-300",
            scrolled
              ? "border-border-strong bg-card/85 backdrop-blur-xl shadow-[0_18px_50px_-30px_rgba(0,0,0,0.9)]"
              : "border-border/60 bg-card/40 backdrop-blur-md"
          )}
        >
          {/* Brand */}
          <a href="#top" className="flex items-center gap-2.5 cursor-pointer">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-[0_8px_24px_-8px_rgba(123,57,252,0.9)]">
              <Grid2x2 className="h-5 w-5" />
            </span>
            <span className="font-sans text-lg font-extrabold tracking-tight">
              Datacore
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-lg px-3 py-2 font-sans text-sm font-medium text-muted-foreground transition-colors hover:text-foreground hover:bg-white/5 cursor-pointer"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2 md:flex">
            <a
              href="#pricing"
              className="rounded-xl border border-border-strong bg-white/5 px-4 py-2 font-cabin text-sm font-semibold text-foreground transition-colors hover:bg-white/10 cursor-pointer"
            >
              Sign in
            </a>
            <a
              href="#contact"
              className="rounded-xl bg-primary px-4 py-2 font-cabin text-sm font-semibold text-primary-foreground shadow-[0_10px_28px_-10px_rgba(123,57,252,0.9)] transition-all hover:bg-primary-soft hover:-translate-y-0.5 cursor-pointer"
            >
              Get started
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-border-strong bg-white/5 text-foreground md:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>

      {/* Mobile overlay menu */}
      {open && (
        <div className="fixed inset-0 top-0 z-40 bg-background/95 backdrop-blur-xl md:hidden">
          <div className="mx-auto flex h-full max-w-7xl flex-col gap-2 px-6 pt-28">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl border border-border bg-card px-5 py-4 font-sans text-lg font-semibold cursor-pointer"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-2xl bg-primary px-5 py-4 text-center font-cabin text-lg font-semibold text-primary-foreground cursor-pointer"
            >
              Get started
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
