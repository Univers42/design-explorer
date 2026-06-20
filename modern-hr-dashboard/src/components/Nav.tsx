import { useState, useEffect } from "react"
import { Bell, Menu, X, Settings } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { Squish } from "./Squish"
import { NAV } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [active, setActive] = useState<string>("Dashboard")
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (label: string) => {
    setActive(label)
    setOpen(false)
    document.getElementById("modules")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-5 pt-3 sm:pt-4">
      <nav
        className={cn(
          "mx-auto flex max-w-[1400px] items-center justify-between gap-2 rounded-[1.75rem] px-3 sm:px-4 py-2.5 transition-all duration-300",
          scrolled ? "clay" : "bg-white/55 backdrop-blur-xl border border-white/70 shadow-[0_8px_24px_rgba(140,145,150,0.18)]"
        )}
      >
        {/* brand pill */}
        <Squish
          as="a"
          href="#top"
          className="jelly-ink gloss flex items-center gap-2 rounded-full px-5 py-2 text-base font-extrabold tracking-tight"
        >
          <span className="grid h-5 w-5 place-items-center rounded-full bg-jelly text-ink text-[11px] font-black shadow-[inset_0_-2px_3px_rgba(180,130,0,0.4)]">
            T
          </span>
          Talvex
        </Squish>

        {/* center nav links — tactile pill group */}
        <div className="hidden lg:flex items-center gap-1 clay-inset rounded-full px-1.5 py-1.5">
          {NAV.map((label) => (
            <Squish
              key={label}
              onClick={() => go(label)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                active === label
                  ? "jelly-ink gloss text-white"
                  : "text-mist hover:text-ink"
              )}
            >
              {label}
            </Squish>
          ))}
        </div>

        {/* right cluster */}
        <div className="flex items-center gap-2">
          <Squish className="hidden sm:flex clay items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold text-ink-soft squish-deep">
            <Settings className="h-3.5 w-3.5" /> Configs
          </Squish>

          <Squish className="relative clay rounded-full p-3 squish-deep" aria-label="Notifications">
            <Bell className="h-[15px] w-[15px] text-ink-soft" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-jelly shadow-[0_0_0_2px_white]" />
          </Squish>

          <Squish
            className="grid h-11 w-11 place-items-center overflow-hidden rounded-full chrome squish-deep"
            aria-label="Profile"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-sm font-black text-jelly">
              K
            </span>
          </Squish>

          <Squish
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden clay grid h-11 w-11 place-items-center rounded-full squish-deep"
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Squish>
        </div>
      </nav>

      {/* mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className="lg:hidden mx-auto mt-2 flex max-w-[1400px] flex-wrap gap-1.5 rounded-[1.5rem] clay p-3"
          >
            {NAV.map((label) => (
              <Squish
                key={label}
                onClick={() => go(label)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold",
                  active === label ? "jelly-ink gloss text-white" : "text-ink-soft"
                )}
              >
                {label}
              </Squish>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
