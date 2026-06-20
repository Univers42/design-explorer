import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { Logo } from "./Brand"
import { Button } from "./ui/button"
import { NAV_LINKS } from "@/data"

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header
      className={`sticky top-0 z-50 border-b-[3px] border-black bg-[var(--paper)] transition-shadow duration-100 ${
        scrolled ? "shadow-[0_6px_0_0_#000]" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="cursor-pointer border-[2px] border-transparent px-3 py-1.5 font-mono text-sm font-bold uppercase tracking-tight transition-none hover:border-black hover:bg-[var(--accent-yellow)] focus-visible:border-black focus-visible:bg-[var(--accent-yellow)] focus-visible:outline-none"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#login"
            className="cursor-pointer font-mono text-sm font-bold uppercase tracking-tight underline-offset-4 hover:underline"
          >
            Log in
          </a>
          <Button size="sm" variant="ink" asChild>
            <a href="#download">Download</a>
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex h-11 w-11 cursor-pointer items-center justify-center border-[3px] border-black bg-white shadow-[3px_3px_0_0_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-black md:hidden"
        >
          {open ? <X className="size-6 stroke-[3]" /> : <Menu className="size-6 stroke-[3]" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18, ease: "linear" }}
            className="overflow-hidden border-t-[3px] border-black bg-[var(--paper)] md:hidden"
          >
            <div className="flex flex-col gap-2 px-4 py-4">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="cursor-pointer border-[3px] border-black bg-white px-4 py-3 font-display text-lg font-bold uppercase tracking-brutal shadow-brut-sm active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
                >
                  {l.label}
                </a>
              ))}
              <Button variant="ink" className="mt-2" asChild>
                <a href="#download" onClick={() => setOpen(false)}>
                  Download AuraMail
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
