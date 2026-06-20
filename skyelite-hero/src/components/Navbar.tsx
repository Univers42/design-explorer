import { useEffect, useState } from "react"
import { Menu, X, Plane } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

export function Navbar() {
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
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-300 md:px-8",
          scrolled
            ? "my-3 rounded-2xl border border-hairline/80 bg-white/85 py-3 shadow-[0_8px_30px_rgba(16,24,40,0.08)] backdrop-blur-md md:my-4"
            : "py-6"
        )}
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 text-ink"
          aria-label="SkyElite home"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink text-white">
            <Plane className="h-4 w-4 -rotate-45" />
          </span>
          <span className="text-2xl font-semibold tracking-tight">SkyElite</span>
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="text-sm font-medium text-ink/80 transition-colors hover:text-ink"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:block">
          <button
            onClick={() => go("#start")}
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1a2229]"
          >
            Book Now
          </button>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-lg border border-hairline bg-white text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-4 mt-1 overflow-hidden rounded-2xl border border-hairline bg-white/95 shadow-xl backdrop-blur-md md:hidden"
          >
            <nav className="flex flex-col p-2">
              {NAV_LINKS.map((l) => (
                <button
                  key={l.href}
                  onClick={() => go(l.href)}
                  className="rounded-xl px-4 py-3 text-left text-base font-medium text-ink transition-colors hover:bg-surface-alt"
                >
                  {l.label}
                </button>
              ))}
              <button
                onClick={() => go("#start")}
                className="mt-1 rounded-xl bg-ink px-4 py-3 text-center text-base font-semibold text-white"
              >
                Book Now
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
