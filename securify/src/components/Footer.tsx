import { motion } from "motion/react"
import { Logo } from "./Logo"

const groups = [
  {
    title: "platform",
    links: ["encryption", "zero-trust", "threat detection", "vault"],
  },
  {
    title: "company",
    links: ["about", "careers", "blog", "press"],
  },
  {
    title: "support",
    links: ["docs", "status", "security", "contact"],
  },
]

const spring = { type: "spring" as const, stiffness: 320, damping: 18 }

export function Footer() {
  return (
    <footer className="relative px-5 pb-10 pt-8 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="clay gloss rounded-[2.5rem] p-8 md:p-12">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
            <div>
              <div className="flex items-center gap-2">
                <Logo className="h-6 w-6 text-white" />
                <span className="text-lg font-medium text-white">securify</span>
              </div>
              <p className="mt-4 max-w-xs text-sm text-white/55">
                we guard your data with utmost care, empowering you with privacy
                everywhere.
              </p>
              <motion.button
                whileTap={{ scale: 0.93 }}
                transition={spring}
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="chrome gloss tactile squish mt-6 rounded-full px-6 py-3 text-sm font-medium"
              >
                get started
              </motion.button>
            </div>

            {groups.map((g) => (
              <div key={g.title}>
                <h4 className="text-sm font-medium text-white">{g.title}</h4>
                <ul className="mt-4 space-y-2.5">
                  {g.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#top"
                        className="tactile inline-block text-sm text-white/55 transition-colors hover:text-white"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row">
            <span>© 2026 securify, inc. all rights reserved.</span>
            <div className="flex gap-5">
              <a href="#top" className="tactile hover:text-white">
                privacy
              </a>
              <a href="#top" className="tactile hover:text-white">
                terms
              </a>
              <a href="#top" className="tactile hover:text-white">
                cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
