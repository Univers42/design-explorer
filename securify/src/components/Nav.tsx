import { useState } from "react"
import { motion } from "motion/react"
import { Menu, X } from "lucide-react"
import { Logo } from "./Logo"

const links = [
  { label: "platform", href: "#platform" },
  { label: "solutions", href: "#solutions" },
  { label: "pricing", href: "#pricing" },
  { label: "support", href: "#faq" },
]

const spring = { type: "spring" as const, stiffness: 320, damping: 18 }

export function Nav() {
  const [open, setOpen] = useState(false)

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <nav className="absolute left-0 right-0 top-0 z-20 px-4 pt-6 md:px-10">
      <div className="flex items-center justify-between gap-4">
        {/* brand pill */}
        <motion.a
          href="#top"
          whileTap={{ scale: 0.92 }}
          transition={spring}
          className="jelly tactile squish flex items-center gap-2 rounded-full py-3 pl-4 pr-6"
          onClick={(e) => {
            e.preventDefault()
            go("#top")
          }}
        >
          <Logo className="h-5 w-5 text-white" />
          <span className="text-sm font-medium tracking-tight text-white">
            securify
          </span>
        </motion.a>

        {/* center pill */}
        <div className="jelly hidden items-center gap-1 rounded-full px-2 py-2 md:flex">
          {links.map((l) => (
            <motion.a
              key={l.href}
              href={l.href}
              whileTap={{ scale: 0.88 }}
              transition={spring}
              onClick={(e) => {
                e.preventDefault()
                go(l.href)
              }}
              className="tactile squish rounded-full px-5 py-2 text-sm text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              {l.label}
            </motion.a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {/* mobile toggle */}
          <motion.button
            whileTap={{ scale: 0.86 }}
            transition={spring}
            onClick={() => setOpen((o) => !o)}
            aria-label="toggle menu"
            aria-expanded={open}
            className="jelly tactile squish flex h-11 w-11 items-center justify-center rounded-full text-white md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </motion.button>

          {/* get started — chrome jelly button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            transition={spring}
            onClick={() => go("#contact")}
            className="chrome tactile squish gloss rounded-full px-6 py-3 text-sm font-medium"
          >
            get started
          </motion.button>
        </div>
      </div>

      {/* mobile sheet */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={spring}
          className="jelly mt-3 flex flex-col gap-1 rounded-3xl p-3 md:hidden"
        >
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="tactile squish rounded-2xl px-4 py-3 text-left text-sm text-white/80 hover:bg-white/10 hover:text-white"
            >
              {l.label}
            </button>
          ))}
        </motion.div>
      )}
    </nav>
  )
}
