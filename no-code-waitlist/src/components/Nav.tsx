import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { Boxes, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const links = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4"
    >
      <div
        className={cn(
          "chrome-panel mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 md:px-6",
          scrolled ? "shadow-[0_18px_50px_-18px_rgba(255,46,154,0.5)]" : ""
        )}
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex cursor-pointer items-center gap-2"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-b from-white via-[#ff8ad0] to-[#ff2e9a] shadow-[inset_0_2px_2px_rgba(255,255,255,0.9),0_0_18px_rgba(255,46,154,0.6)]">
            <Boxes className="h-5 w-5 text-[#3a0030]" strokeWidth={2.5} />
          </span>
          <span
            className="text-lg font-extrabold tracking-wider chrome-text"
            style={{ fontFamily: "var(--font-display)" }}
          >
            NOVA<span className="neon-pink-glow text-[#ff69b4]">*</span>BLOX
          </span>
        </button>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="cursor-pointer text-sm font-medium text-white/75 transition-colors hover:text-[#00ffff] hover:[text-shadow:0_0_10px_rgba(0,255,255,0.7)]"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={() => go("#waitlist")}
            className="y2k-btn h-9 px-5 text-xs"
          >
            Join waitlist
          </button>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-white/30 bg-white/10 text-white md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="chrome-panel mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-3xl p-3 md:hidden"
        >
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="cursor-pointer rounded-2xl px-4 py-3 text-left text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-[#00ffff]"
            >
              {l.label}
            </button>
          ))}
          <button onClick={() => go("#waitlist")} className="y2k-btn mt-1 h-11">
            Join waitlist
          </button>
        </motion.div>
      )}
    </motion.nav>
  )
}
