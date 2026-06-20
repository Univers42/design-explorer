import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { LogoMark } from "./LogoMark"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const links = [
  { label: "Features", href: "#features" },
  { label: "Inbox", href: "#showcase" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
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
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={cn(
          "flex w-full max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled
            ? "surface-glass shadow-extrude"
            : "border border-transparent bg-transparent"
        )}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="group flex cursor-pointer items-center gap-2.5"
        >
          <span className="anim-float inline-flex">
            <LogoMark className="h-7 w-7 transition-transform duration-300 group-hover:scale-110" />
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-silver-2">
            Aura
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="cursor-pointer rounded-lg px-3.5 py-2 text-sm font-medium text-silver/70 transition-colors duration-300 hover:bg-white/5 hover:text-silver-2 focus-visible:ring-[3px] focus-visible:ring-gold/40 focus-visible:outline-none"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" size="sm" onClick={() => go("#cta")}>
            Sign in
          </Button>
          <Button size="sm" onClick={() => go("#cta")}>
            Get Aura
          </Button>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="surface-glass shadow-press flex size-10 cursor-pointer items-center justify-center rounded-xl text-silver-2 md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="surface-glass shadow-float absolute inset-x-4 top-20 rounded-2xl p-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {links.map((l) => (
                <button
                  key={l.href}
                  onClick={() => go(l.href)}
                  className="cursor-pointer rounded-xl px-4 py-3 text-left text-base font-medium text-silver-2 transition-colors hover:bg-white/5"
                >
                  {l.label}
                </button>
              ))}
              <Button className="mt-2 w-full" onClick={() => go("#cta")}>
                Get Aura
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
