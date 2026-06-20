import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { NAV_LINKS } from "@/data"
import { Logo } from "./Logo"
import { cn } from "@/lib/utils"

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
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
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-oled-line bg-black/80 backdrop-blur-xl"
          : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
        <a href="#top" className="flex items-center gap-2.5">
          <Logo />
          <span className="text-[15px] font-bold tracking-tight text-ink">
            Vault<span className="text-neon-green glow-green">Shield</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ink-mute transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#install"
            className="rounded-full bg-neon-green px-5 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-[1.03] halo-green"
          >
            Start For Free
          </a>
          <a
            href="#help"
            className="rounded-full border border-oled-line bg-oled-700 px-5 py-2.5 text-sm font-semibold text-ink-soft transition-colors hover:border-ink-faint hover:text-ink"
          >
            Sign In
          </a>
        </div>

        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="grid h-10 w-10 place-items-center rounded-lg border border-oled-line bg-oled-700 text-ink md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="fixed right-0 top-0 z-50 flex h-[100dvh] w-[min(88vw,360px)] flex-col border-l border-oled-line bg-oled-900 p-6 md:hidden"
              style={{ boxShadow: "-12px 0 48px rgba(0,0,0,0.8)" }}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.45 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Logo />
                  <span className="font-bold tracking-tight text-ink">
                    Vault<span className="text-neon-green">Shield</span>
                  </span>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="grid h-10 w-10 place-items-center rounded-lg border border-oled-line bg-oled-700 text-ink"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="my-6 h-px bg-oled-line" />

              <nav className="flex flex-col gap-1">
                {NAV_LINKS.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.18 + i * 0.07 }}
                    className="rounded-lg px-3 py-3 text-lg font-medium text-ink-soft transition-colors hover:bg-oled-700 hover:text-neon-green"
                  >
                    {l.label}
                  </motion.a>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-3 pt-6">
                <a
                  href="#install"
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-neon-green px-5 py-3 text-center text-sm font-semibold text-black halo-green"
                >
                  Start For Free
                </a>
                <a
                  href="#help"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-oled-line bg-oled-700 px-5 py-3 text-center text-sm font-semibold text-ink-soft"
                >
                  Sign In
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
