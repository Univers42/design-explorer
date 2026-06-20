import { useEffect, useState } from "react"
import { Menu, X, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

const links = [
  { href: "#features", label: "Features" },
  { href: "#how", label: "How it works" },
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
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "mx-auto mt-3 flex max-w-6xl items-center justify-between gap-4 rounded-2xl px-4 py-3 transition-all duration-500 sm:px-6",
          scrolled
            ? "aurora-glass mx-3 shadow-[0_8px_40px_-12px_rgba(155,92,255,0.45)]"
            : "border border-transparent"
        )}
      >
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-700">
          <span className="grid size-8 place-items-center rounded-xl aurora-fill text-ink shadow-[0_0_24px_-4px_rgba(41,240,224,0.7)]">
            <Sparkles className="size-4" />
          </span>
          <span className="aurora-text">Keep&nbsp;Ahead</span>
          <sup className="text-[10px] text-fg-dim-2">®</sup>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-fg-muted transition-colors hover:text-fg"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#login"
            className="text-sm text-fg-muted transition-colors hover:text-fg"
          >
            Log in
          </a>
          <a
            href="#cta"
            className="shimmer cursor-pointer rounded-full aurora-fill px-5 py-2 text-sm font-600 text-ink shadow-[0_8px_30px_-8px_rgba(79,123,255,0.8)] transition-transform hover:scale-[1.03]"
          >
            Start free
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid size-10 cursor-pointer place-items-center rounded-xl border border-white/10 text-fg md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="mx-3 mt-2 rounded-2xl aurora-glass p-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-sm text-fg-muted transition-colors hover:bg-white/5 hover:text-fg"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#cta"
              onClick={() => setOpen(false)}
              className="mt-2 cursor-pointer rounded-full aurora-fill px-5 py-3 text-center text-sm font-600 text-ink"
            >
              Start free
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
