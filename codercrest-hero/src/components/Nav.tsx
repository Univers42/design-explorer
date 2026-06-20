import { useEffect, useState } from "react"
import { Menu, X, Sparkles } from "lucide-react"
import { NAV } from "@/data"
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

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-2.5" : "py-4"
      )}
    >
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl px-4 py-2.5 transition-all",
          scrolled ? "cc-glass shadow-[0_10px_40px_-12px_rgba(0,0,0,0.6)]" : "border border-transparent"
        )}
      >
        <a href="#top" className="flex items-center gap-2.5 font-[var(--font-display)]">
          <span className="grid size-8 place-items-center rounded-xl bg-[var(--color-ai)]/15 text-[var(--color-ai-soft)] ring-1 ring-[var(--color-ai)]/40">
            <Sparkles className="size-4" />
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-[var(--color-ink)]">
            Coder<span className="text-[var(--color-ai-soft)]">Crest</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="cursor-pointer rounded-lg px-3 py-1.5 text-sm text-[var(--color-ink-dim)] transition-colors hover:bg-white/5 hover:text-[var(--color-ink)]"
            >
              {n.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href="#console"
            className="cursor-pointer rounded-lg px-3 py-1.5 text-sm text-[var(--color-ink-dim)] transition-colors hover:text-[var(--color-ink)]"
          >
            Sign in
          </a>
          <a
            href="#contact"
            className="cc-cta cursor-pointer px-4 py-2 text-sm font-medium text-white"
          >
            Join the movement
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="cursor-pointer rounded-lg p-2 text-[var(--color-ink)] transition-colors hover:bg-white/5 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl md:hidden">
          <div className="cc-glass flex flex-col gap-1 rounded-2xl p-3">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="cursor-pointer rounded-lg px-3 py-2 text-sm text-[var(--color-ink-dim)] transition-colors hover:bg-white/5 hover:text-[var(--color-ink)]"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="cc-cta mt-1 cursor-pointer px-4 py-2.5 text-center text-sm font-medium text-white"
            >
              Join the movement
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
