import { useEffect, useState } from "react"
import { Menu, X, Radio } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { Button } from "@/components/ui/button"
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
          ? "bg-[rgba(7,4,23,0.82)] backdrop-blur-md border-b border-[rgba(138,77,255,0.3)] shadow-[0_8px_40px_-12px_rgba(138,77,255,0.45)]"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <button
          onClick={() => go("#top")}
          className="group flex cursor-pointer items-center gap-2"
          aria-label="Neo Museum home"
        >
          <span className="grid size-8 place-items-center border border-[#ff2e97] bg-[rgba(255,46,151,0.12)] shadow-[0_0_14px_rgba(255,46,151,0.5)]">
            <Radio className="size-4 text-[#ff2e97]" />
          </span>
          <span className="font-display text-sm font-extrabold tracking-[0.28em] text-[#eae6ff]">
            NEO<span className="neon-pink">·</span>MUSEUM
          </span>
        </button>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="cursor-pointer font-hud text-[11px] uppercase tracking-[0.25em] text-[#9b93cf] transition-colors hover:text-[#19e3ff]"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button size="sm" onClick={() => go("#book")}>
            Book uplink
          </Button>
        </div>

        <button
          className="grid size-10 cursor-pointer place-items-center border border-[rgba(25,227,255,0.4)] text-[#19e3ff] md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[rgba(138,77,255,0.3)] bg-[rgba(7,4,23,0.96)] backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {navLinks.map((l) => (
                <button
                  key={l.href}
                  onClick={() => go(l.href)}
                  className="cursor-pointer py-3 text-left font-hud text-sm uppercase tracking-[0.22em] text-[#cfc8ff] hover:text-[#19e3ff]"
                >
                  {l.label}
                </button>
              ))}
              <Button className="mt-3 w-full" onClick={() => go("#book")}>
                Book uplink
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
