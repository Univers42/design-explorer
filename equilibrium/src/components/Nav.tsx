import { useEffect, useState } from "react"
import { Menu, X, Infinity as InfinityIcon } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-none",
        scrolled
          ? "border-b-[1.5px] border-ink bg-paper"
          : "border-b border-transparent bg-paper/0"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        {/* masthead */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="flex items-center gap-2 text-ink"
        >
          <span className="grid size-8 place-items-center border-[1.5px] border-ink bg-ink text-paper">
            <InfinityIcon size={17} strokeWidth={2} />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">
            Equilibrium
          </span>
        </a>

        {/* desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="cursor-pointer px-3 py-2 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-pencil transition-none hover:text-ink hover:underline hover:decoration-2 hover:underline-offset-4"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={() => go("#editions")}
            className="cursor-pointer font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink hover:underline hover:decoration-2 hover:underline-offset-4"
          >
            Sign in
          </button>
          <button
            onClick={() => go("#join")}
            className="ink-btn ink-btn-solid cursor-pointer"
          >
            Begin Now
          </button>
        </div>

        {/* mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-9 cursor-pointer place-items-center border-[1.5px] border-ink bg-paper text-ink md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* mobile sheet */}
      {open && (
        <div className="border-t-[1.5px] border-ink bg-paper px-5 pb-5 pt-2 md:hidden">
          {NAV_LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="flex w-full cursor-pointer items-center justify-between border-b border-ink/15 py-3.5 font-display text-lg text-ink"
            >
              {l.label}
              <span className="label-mono">›</span>
            </button>
          ))}
          <div className="mt-4 flex gap-3">
            <button
              onClick={() => go("#editions")}
              className="ink-btn ink-btn-ghost flex-1 cursor-pointer"
            >
              Sign in
            </button>
            <button
              onClick={() => go("#join")}
              className="ink-btn ink-btn-solid flex-1 cursor-pointer"
            >
              Begin Now
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
