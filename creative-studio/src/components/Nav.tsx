import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { X, ArrowUpRight } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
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

  const go = (href: string) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-500",
          scrolled
            ? "bg-ink/70 backdrop-blur-xl border-b border-white/10"
            : "bg-transparent"
        )}
      >
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-5 pt-5 pb-4 sm:px-8 md:px-12 md:pt-6">
          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: "smooth" })
            }}
            className="flex cursor-pointer items-center gap-3"
            aria-label="Creative Studio home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-accent">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            </span>
            <span className="eyebrow hidden text-foreground sm:inline">
              Creative&nbsp;Studio
            </span>
          </a>

          {/* Center links */}
          <ul className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault()
                    go(l.href)
                  }}
                  className="eyebrow cursor-pointer text-foreground/90 transition-colors hover:text-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-soft"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="flex h-9 w-9 cursor-pointer flex-col items-center justify-center gap-1 rounded-full bg-white text-ink transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-soft md:bg-accent"
          >
            <span className="h-0.5 w-4 bg-ink md:bg-white" />
            <span className="h-0.5 w-4 bg-ink md:bg-white" />
            <span className="h-0.5 w-4 bg-ink md:bg-white" />
          </button>
        </nav>
      </header>

      {/* Mobile / full menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col bg-ink px-5 py-5 sm:px-8 md:px-12"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-accent">
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              </span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-ink transition-transform hover:scale-105"
              >
                <X size={18} />
              </button>
            </div>

            <ul className="mt-16 flex flex-col gap-8">
              {NAV_LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i + 0.1 }}
                >
                  <a
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault()
                      go(l.href)
                    }}
                    className="display cursor-pointer text-3xl uppercase tracking-widest text-foreground transition-colors hover:text-accent-soft"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                go("#contact")
              }}
              className="mt-auto flex cursor-pointer items-center gap-2 text-xl font-semibold uppercase tracking-widest text-accent-soft"
            >
              Work With Us <ArrowUpRight size={22} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
