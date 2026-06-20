import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { NAV_LINKS } from "@/data"

export function StickyNav() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.85)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.header
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
          className="fixed inset-x-0 top-0 z-40 border-b border-navy/10 bg-paper/90 backdrop-blur-md"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="cursor-pointer text-xl font-bold tracking-wider text-navy"
            >
              EVR
            </button>

            <nav className="hidden items-center gap-7 md:flex">
              {NAV_LINKS.map((l) => (
                <button
                  key={l.label}
                  onClick={() => document.querySelector(l.href)?.scrollIntoView({ behavior: "smooth" })}
                  className="cursor-pointer text-sm font-medium text-ink/70 transition-colors hover:text-navy"
                >
                  {l.label}
                </button>
              ))}
            </nav>

            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="cursor-pointer rounded-full bg-gradient-to-r from-[hsl(220,70%,78%)] to-[hsl(40,80%,82%)] px-5 py-2 text-xs font-semibold uppercase tracking-widest text-black transition-transform hover:scale-[1.03]"
            >
              Get Started
            </button>
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  )
}
