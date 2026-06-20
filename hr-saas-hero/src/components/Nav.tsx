import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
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
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <div
          className={cn(
            "flex w-full items-center justify-between rounded-pill border px-5 py-3 transition-all duration-500",
            scrolled
              ? "border-line bg-paper-2/85 shadow-soft backdrop-blur-xl"
              : "border-transparent bg-transparent"
          )}
        >
          {/* Logo */}
          <button
            onClick={() => go("#top")}
            className="group flex cursor-pointer items-center gap-2.5"
            aria-label="Peoplekit home"
          >
            <span className="grid size-8 place-items-center rounded-xl bg-ink text-paper">
              <span className="font-mono text-sm font-bold">P</span>
            </span>
            <span className="text-[1.05rem] font-semibold tracking-tight">
              Peoplekit
            </span>
          </button>

          {/* Desktop links */}
          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="underline-grow cursor-pointer text-[0.95rem] font-medium text-ink-soft transition-colors hover:text-ink"
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={() => go("#pricing")}
              className="cursor-pointer text-[0.95rem] font-medium text-ink-soft transition-colors hover:text-ink"
            >
              Sign in
            </button>
            <button
              onClick={() => go("#cta")}
              className="btn-gloss cursor-pointer rounded-pill px-5 py-2.5 text-[0.92rem] font-medium transition-transform duration-300 hover:-translate-y-0.5"
            >
              Get started
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-line bg-paper md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mx-5 mt-3 overflow-hidden rounded-3xl border border-line bg-paper-2 p-3 shadow-soft md:hidden"
          >
            {NAV_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="block w-full cursor-pointer rounded-2xl px-4 py-3.5 text-left text-lg font-medium hover:bg-paper"
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => go("#cta")}
              className="btn-gloss mt-2 w-full cursor-pointer rounded-2xl px-4 py-3.5 text-center font-medium"
            >
              Get started
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
