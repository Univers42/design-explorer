import { useEffect, useState } from "react"
import { Menu, X, CheckCircle2, ArrowUpRight } from "lucide-react"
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

  const go = (href: string) => {
    setOpen(false)
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        className={cn(
          "nm-raised flex w-full max-w-5xl items-center justify-between rounded-[22px] px-4 py-2.5 transition-all duration-300 sm:px-5",
          scrolled && "max-w-4xl"
        )}
      >
        {/* Brand */}
        <button
          onClick={() => go("#home")}
          className="group flex cursor-pointer items-center gap-2.5 rounded-2xl px-1.5 py-1"
          aria-label="Taskly home"
        >
          <span className="nm-disc grid size-9 place-items-center rounded-[14px]">
            <CheckCircle2 className="size-5 text-accent" strokeWidth={2.4} />
          </span>
          <span className="text-[19px] font-extrabold tracking-tight text-ink">
            Taskly
          </span>
        </button>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <button
                onClick={() => go(l.href)}
                className="cursor-pointer rounded-xl px-3.5 py-2 text-[14px] font-semibold text-ink-soft transition-colors hover:text-ink"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-2 md:flex">
          <button
            onClick={() => go("#pricing")}
            className="nm-press cursor-pointer rounded-[14px] px-4 py-2 text-[14px] font-bold text-ink"
          >
            Sign in
          </button>
          <button
            onClick={() => go("#signup")}
            className="nm-accent group flex cursor-pointer items-center gap-1.5 rounded-[14px] px-4 py-2 text-[14px] font-bold"
          >
            Sign up
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="nm-press grid size-10 cursor-pointer place-items-center rounded-[14px] text-ink md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {/* Mobile sheet */}
      {open && (
        <div className="nm-raised-lg absolute top-[72px] left-4 right-4 rounded-[24px] p-3 md:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <button
                  onClick={() => go(l.href)}
                  className="w-full cursor-pointer rounded-2xl px-4 py-3 text-left text-[15px] font-semibold text-ink-soft transition-colors hover:text-ink"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-2 grid grid-cols-2 gap-2 px-1 pb-1">
            <button
              onClick={() => go("#pricing")}
              className="nm-press cursor-pointer rounded-[14px] px-4 py-2.5 text-[14px] font-bold text-ink"
            >
              Sign in
            </button>
            <button
              onClick={() => go("#signup")}
              className="nm-accent cursor-pointer rounded-[14px] px-4 py-2.5 text-[14px] font-bold"
            >
              Sign up
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
