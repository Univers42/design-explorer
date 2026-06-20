import { useEffect, useState } from "react"
import { Menu, X, Wallet } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { cn } from "@/lib/utils"
import { Wordmark } from "./Logo"
import { navLinks } from "@/data"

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
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-pill px-4 py-2.5 transition-all duration-300 sm:px-5",
          scrolled
            ? "glass shadow-[0_10px_40px_-18px_rgba(247,147,26,0.5)]"
            : "border border-transparent bg-transparent"
        )}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="flex cursor-pointer items-center gap-2.5"
        >
          <Wordmark className="flex items-center gap-2" />
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="cursor-pointer rounded-pill px-4 py-2 font-mono text-[12px] uppercase tracking-[0.14em] text-fg-muted transition-colors hover:text-white"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              go("#contact")
            }}
            className="btc-cta hidden cursor-pointer items-center gap-2 rounded-pill px-4 py-2 font-mono text-[12px] font-bold uppercase tracking-[0.12em] transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            <Wallet size={15} strokeWidth={2.2} />
            Connect
          </a>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 cursor-pointer place-items-center rounded-pill border border-bitcoin/30 text-white transition-colors hover:bg-bitcoin/10 md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="glass mx-auto mt-2 max-w-6xl overflow-hidden rounded-card p-2 md:hidden"
          >
            {navLinks.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="block w-full cursor-pointer rounded-xl px-4 py-3 text-left font-mono text-sm uppercase tracking-[0.12em] text-fg-muted transition-colors hover:bg-bitcoin/10 hover:text-white"
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => go("#contact")}
              className="btc-cta mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 font-mono text-sm font-bold uppercase tracking-[0.12em]"
            >
              <Wallet size={15} /> Connect Wallet
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
