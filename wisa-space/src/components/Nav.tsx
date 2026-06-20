import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { Menu, X, Orbit } from "lucide-react"
import { nav } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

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
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5"
    >
      <nav
        className={cn(
          "glass mx-auto flex max-w-6xl items-center justify-between rounded-[var(--radius-pill)] px-4 py-2.5 transition-all duration-500 sm:px-6",
          scrolled && "glass-strong"
        )}
      >
        <button
          onClick={() => go("#top")}
          className="group flex cursor-pointer items-center gap-2.5"
        >
          <span className="grid size-9 place-items-center rounded-full bg-[var(--color-system-blue)] glow-blue">
            <Orbit className="size-5 text-white transition-transform duration-700 group-hover:rotate-180" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-[var(--color-ink)]">
            WISA
          </span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <button
              key={item.href}
              onClick={() => go(item.href)}
              className="cursor-pointer rounded-full px-3.5 py-2 text-sm font-medium text-[var(--color-ink-dim)] transition-colors hover:bg-[var(--color-glass-strong)] hover:text-[var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)]"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => go("#contact")}
            className="hidden cursor-pointer rounded-full bg-[var(--color-system-blue)] px-5 py-2.5 text-sm font-semibold text-white glow-blue transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)] sm:inline-flex"
          >
            Request access
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="grid size-10 cursor-pointer place-items-center rounded-full text-[var(--color-ink)] transition-colors hover:bg-[var(--color-glass-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)] md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong mx-auto mt-3 max-w-6xl rounded-[var(--radius-window)] p-3 md:hidden"
        >
          {nav.map((item) => (
            <button
              key={item.href}
              onClick={() => go(item.href)}
              className="block w-full cursor-pointer rounded-2xl px-4 py-3 text-left text-base font-medium text-[var(--color-ink-dim)] transition-colors hover:bg-[var(--color-glass)] hover:text-[var(--color-ink)]"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => go("#contact")}
            className="mt-2 block w-full cursor-pointer rounded-2xl bg-[var(--color-system-blue)] px-4 py-3 text-center text-base font-semibold text-white glow-blue"
          >
            Request access
          </button>
        </motion.div>
      )}
    </motion.header>
  )
}
