import { useEffect, useState } from "react"
import { Menu, X, Sparkles } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { Logo } from "./Logo"
import { Button } from "./ui/button"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "Studio", href: "#studio" },
  { label: "Features", href: "#features" },
  { label: "Gallery", href: "#gallery" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-[2rem] px-4 py-3 transition-all sm:px-5",
          scrolled ? "clay" : "clay-pill"
        )}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            go("#top")
          }}
          className="flex items-center gap-2 font-display text-xl font-700 tracking-tight text-[color:var(--color-ink)]"
        >
          <Logo className="size-8 animate-[float_7s_ease-in-out_infinite]" />
          <span className="font-display text-2xl font-semibold">bloom</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="cursor-pointer rounded-full px-4 py-2 font-display text-sm font-medium text-[color:var(--color-ink-soft)] transition-colors hover:text-[color:var(--color-grape)]"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="grape"
            size="pill"
            className="hidden sm:inline-flex"
            onClick={() => go("#cta")}
          >
            <Sparkles className="size-4" />
            Try Bloom
          </Button>
          <Button
            variant="pill"
            size="icon-sm"
            className="md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="clay mx-auto mt-3 max-w-6xl overflow-hidden p-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {LINKS.map((l) => (
                <button
                  key={l.href}
                  onClick={() => go(l.href)}
                  className="cursor-pointer rounded-2xl px-4 py-3 text-left font-display font-medium text-[color:var(--color-ink-soft)] transition-colors hover:bg-white/70 hover:text-[color:var(--color-grape)]"
                >
                  {l.label}
                </button>
              ))}
              <Button variant="grape" className="mt-1" onClick={() => go("#cta")}>
                <Sparkles className="size-4" />
                Try Bloom free
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
