import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { Logo } from "./Logo"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "Our Approach", href: "#approach" },
  { label: "Products", href: "#products" },
  { label: "Story", href: "#story" },
  { label: "Resources", href: "#resources" },
  { label: "Billing", href: "#billing" },
]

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
        scrolled
          ? "bg-[#070a12]/70 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-10 lg:py-5">
        {/* Left: mark + wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="group flex cursor-pointer items-center gap-2.5"
        >
          <Logo size={22} className="text-white transition-transform duration-500 group-hover:rotate-180" />
          <span className="text-lg font-light tracking-tight text-white">Slate</span>
        </a>

        {/* Center links */}
        <div className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault()
                go(l.href)
              }}
              className="nav-link cursor-pointer text-sm text-white/70 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Right: CTA */}
        <div className="flex items-center gap-2">
          <a
            href="#start"
            onClick={(e) => {
              e.preventDefault()
              go("#start")
            }}
            className="liquid-glass hidden cursor-pointer rounded-xl px-4 py-2 text-xs font-light text-white/90 transition-transform duration-300 hover:scale-[1.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:inline-block sm:px-5 sm:text-sm"
            style={{ background: "rgba(255,255,255,0.22)" }}
          >
            Start today
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="liquid-glass flex size-9 cursor-pointer items-center justify-center rounded-xl text-white lg:hidden"
            style={{ background: "rgba(255,255,255,0.18)" }}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-white/5 bg-[#070a12]/90 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4 sm:px-6">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault()
                    go(l.href)
                  }}
                  className="cursor-pointer rounded-lg px-3 py-3 text-sm text-white/75 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#start"
                onClick={(e) => {
                  e.preventDefault()
                  go("#start")
                }}
                className="mt-2 cursor-pointer rounded-lg bg-gradient-to-r from-primary to-accent px-3 py-3 text-center text-sm font-normal text-white"
              >
                Start today
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
