import * as React from "react"
import { Menu, X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [open, setOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <nav
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 transition-all duration-300 lg:px-8",
          scrolled && "lg:px-6"
        )}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="group flex items-center gap-2"
        >
          <span className="grid h-8 w-8 place-items-center rounded-sm bg-cyan text-primary-foreground">
            <span className="font-display text-sm font-bold">A</span>
          </span>
          <span className="font-display text-base font-bold tracking-[0.18em] text-foreground uppercase">
            Axentra
          </span>
        </a>

        {/* desktop links */}
        <div
          className={cn(
            "hidden items-center gap-1 rounded-full px-2 py-1.5 lg:flex",
            "glass"
          )}
        >
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault()
                go(l.href)
              }}
              className="cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs tracking-wide text-muted-foreground uppercase transition-colors hover:bg-white/10 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#pricing"
            onClick={(e) => {
              e.preventDefault()
              go("#pricing")
            }}
            className="hidden cursor-pointer rounded-full bg-cyan px-5 py-2 font-mono text-xs font-bold tracking-wide text-primary-foreground uppercase transition-all hover:shadow-[0_0_24px_-2px_rgba(0,229,255,0.7)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none lg:inline-flex"
          >
            Get Access
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-full glass text-foreground transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="mx-4 mt-3 overflow-hidden rounded-2xl border border-white/10 bg-[rgba(8,9,14,0.97)] p-4 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault()
                    go(l.href)
                  }}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: i * 0.05,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                  className="cursor-pointer rounded-lg px-4 py-3 font-display text-sm font-bold tracking-wide text-muted-foreground uppercase transition-colors hover:bg-white/5 hover:text-foreground"
                >
                  {l.label}
                </motion.a>
              ))}
              <a
                href="#pricing"
                onClick={(e) => {
                  e.preventDefault()
                  go("#pricing")
                }}
                className="mt-2 cursor-pointer rounded-full bg-cyan px-5 py-3 text-center font-mono text-xs font-bold tracking-wide text-primary-foreground uppercase"
              >
                Get Access
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
