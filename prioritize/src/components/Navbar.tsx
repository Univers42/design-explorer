import { useState } from "react"
import { Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { BrandMark } from "./Brand"
import { NAV_LINKS } from "@/data"

export function Navbar() {
  const [open, setOpen] = useState(false)

  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FDFDFD] border-b border-black/[0.06]">
      <nav className="relative flex items-center justify-between px-6 py-5 md:px-12">
        {/* Left — brand */}
        <a
          href="#top"
          onClick={close}
          className="flex items-center gap-2.5 flat-trans cursor-pointer"
        >
          <BrandMark className="w-7 h-7" />
          <span className="text-xl font-semibold tracking-tight text-[#141414]">
            Prioritize
          </span>
        </a>

        {/* Center — desktop links */}
        <div className="hidden md:flex items-center gap-9 absolute left-1/2 -translate-x-1/2">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm text-gray-500 hover:text-black flat-trans cursor-pointer"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Right — desktop auth */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href="#pricing"
            className="px-3 py-2 text-sm text-gray-500 hover:text-black flat-trans cursor-pointer"
          >
            Sign in
          </a>
          <a
            href="#cta"
            className="px-4 py-2 text-sm text-[#141414] bg-white border border-black/10 rounded-xl hover:bg-gray-50 flat-trans cursor-pointer"
          >
            Try for free
          </a>
        </div>

        {/* Mobile — hamburger */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-[#141414] hover:bg-gray-100 flat-trans cursor-pointer"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile — dropdown overlay */}
        <AnimatePresence>
          {open && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="md:hidden absolute top-full left-0 w-full bg-white border-b border-black/10 px-6 py-5 flex flex-col gap-1"
            >
              {NAV_LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={close}
                  className="py-2.5 text-base text-gray-600 hover:text-black flat-trans cursor-pointer"
                >
                  {l.label}
                </a>
              ))}
              <hr className="my-3 border-black/10" />
              <a
                href="#pricing"
                onClick={close}
                className="py-2.5 text-base text-gray-600 hover:text-black flat-trans cursor-pointer"
              >
                Sign in
              </a>
              <a
                href="#cta"
                onClick={close}
                className="mt-1 py-3 text-center text-base font-medium text-white bg-[#2563EB] rounded-xl shadow-lg shadow-blue-500/20 hover:bg-blue-700 flat-trans cursor-pointer"
              >
                Try for free
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
