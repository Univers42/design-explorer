import { useEffect, useState } from "react"
import { Menu, Sparkles, X } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { navLinks } from "@/data"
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
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[color-mix(in_oklab,var(--color-bg)_72%,transparent)] backdrop-blur-xl border-b border-border/70"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 md:px-10">
        <button
          onClick={() => go("#home")}
          className="group flex cursor-pointer items-center gap-2.5"
          aria-label="Neuralyn home"
        >
          <span className="relative grid size-9 place-items-center rounded-xl btn-aurora">
            <Sparkles className="size-4.5 text-[#07041a]" strokeWidth={2.4} />
          </span>
          <span className="text-xl font-bold tracking-tight">Neuralyn</span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="cursor-pointer rounded-lg px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora-cyan/70"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => go("#contact")}
            className="hidden cursor-pointer rounded-lg btn-aurora px-4 py-2 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora-cyan/70 sm:inline-flex"
          >
            Sign In
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="grid size-10 cursor-pointer place-items-center rounded-lg border border-border text-fg md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-border bg-[color-mix(in_oklab,var(--color-bg)_92%,transparent)] backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {navLinks.map((l) => (
                <button
                  key={l.href}
                  onClick={() => go(l.href)}
                  className="cursor-pointer rounded-lg px-3 py-2.5 text-left text-base font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-fg"
                >
                  {l.label}
                </button>
              ))}
              <button
                onClick={() => go("#contact")}
                className="mt-2 cursor-pointer rounded-lg btn-aurora px-4 py-2.5 text-sm font-semibold"
              >
                Sign In
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
