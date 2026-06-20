import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Menu, X, Orbit } from "lucide-react"
import { NAV } from "@/data"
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
        "fixed inset-x-0 top-0 z-50 transition-all duration-400",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <nav
          className={cn(
            "flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-400",
            scrolled ? "glass" : "bg-transparent"
          )}
        >
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-2.5"
            aria-label="Focus AI home"
          >
            <span className="relative grid size-9 place-items-center rounded-xl bg-surface-2">
              <span className="absolute inset-0 rounded-xl fx-sheen opacity-70 blur-[2px]" />
              <Orbit className="relative size-5 text-foreground transition-transform duration-500 group-hover:rotate-180" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">
              Focus<span className="text-kinetic">AI</span>
            </span>
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => (
              <button
                key={item.href}
                onClick={() => go(item.href)}
                className="relative rounded-lg px-3 py-2 text-sm text-muted transition-colors duration-300 hover:text-foreground"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={() => go("#capabilities")}
              className="text-sm text-muted transition-colors duration-300 hover:text-foreground"
            >
              Sign in
            </button>
            <button
              onClick={() => go("#pricing")}
              className="relative overflow-hidden rounded-xl bg-volt px-4 py-2 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.04] active:scale-95"
            >
              Start free
            </button>
          </div>

          <button
            className="grid size-10 place-items-center rounded-xl glass md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2 overflow-hidden rounded-2xl glass md:hidden"
            >
              <div className="flex flex-col p-2">
                {NAV.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => go(item.href)}
                    className="rounded-lg px-4 py-3 text-left text-sm text-muted transition-colors hover:bg-white/5 hover:text-foreground"
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  onClick={() => go("#pricing")}
                  className="mt-1 rounded-xl bg-volt px-4 py-3 text-sm font-semibold text-white"
                >
                  Start free
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
