import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Menu, X } from "lucide-react"
import { TactileButton } from "./TactileButton"

const NAV = [
  { label: "Home", href: "#top" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export function Header({ onCta }: { onCta: () => void }) {
  const [open, setOpen] = useState(false)

  function go(href: string) {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between bg-white/70 px-6 py-4 backdrop-blur-md md:px-12 lg:px-16">
      <div className="flex items-center gap-10">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            go("#top")
          }}
          className="tactile font-manrope text-2xl font-semibold text-[#00041f] md:text-3xl"
        >
          veloce<span className="brand-grad">.</span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              onClick={(e) => {
                e.preventDefault()
                go(n.href)
              }}
              className="group relative font-inter text-base text-[#00041f]"
            >
              {n.label}
              <span className="brand-grad-bg absolute -bottom-1 left-0 h-[2px] w-0 rounded-full transition-all duration-150 ease-out group-hover:w-full" />
            </a>
          ))}
        </nav>
      </div>

      <div className="hidden items-center gap-3 lg:flex">
        <TactileButton variant="ghost" onClick={onCta}>
          Log in
        </TactileButton>
        <TactileButton onClick={onCta}>Sign up</TactileButton>
      </div>

      {/* mobile hamburger */}
      <button
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="tactile relative grid h-11 w-11 place-items-center rounded-full border border-[rgba(0,4,31,0.12)] lg:hidden"
      >
        <AnimatePresence initial={false} mode="wait">
          {open ? (
            <motion.span
              key="x"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="h-5 w-5 text-[#00041f]" />
            </motion.span>
          ) : (
            <motion.span
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Menu className="h-5 w-5 text-[#00041f]" />
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute top-20 right-4 left-4 z-50 rounded-2xl bg-white px-6 py-7 shadow-[0_24px_60px_-20px_rgba(0,4,31,0.35)] lg:hidden"
          >
            <nav className="flex flex-col gap-1">
              {NAV.map((n, i) => (
                <motion.a
                  key={n.label}
                  href={n.href}
                  onClick={(e) => {
                    e.preventDefault()
                    go(n.href)
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i + 0.05 }}
                  className="tactile rounded-xl px-3 py-3 font-inter text-lg text-[#00041f] hover:bg-[#eff4ff]"
                >
                  {n.label}
                </motion.a>
              ))}
            </nav>
            <div className="mt-5 flex flex-col gap-3 border-t border-[rgba(0,4,31,0.1)] pt-5">
              <TactileButton variant="outline" onClick={onCta}>
                Log in
              </TactileButton>
              <TactileButton onClick={onCta}>Sign up</TactileButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
