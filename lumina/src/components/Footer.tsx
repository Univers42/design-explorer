import { useState, type FormEvent } from "react"
import { motion } from "motion/react"
import { ArrowRight, AtSign, Rss, Share2 } from "lucide-react"
import { FOOTER_COLUMNS } from "@/data"
import { LogoMark } from "./Logo"

const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-")

export function Footer() {
  const [email, setEmail] = useState("")
  const [done, setDone] = useState(false)

  function subscribe(e: FormEvent) {
    e.preventDefault()
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setDone(true)
      setEmail("")
    }
  }

  return (
    <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10">
      {/* Liquid-glass footer — exact spec props/classes */}
      <motion.footer
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
        className="liquid-glass liquid-glass-xl mt-32 w-full rounded-3xl p-6 text-white/70 md:mt-64 md:p-10"
      >
        {/* Top grid */}
        <div className="mb-10 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 text-white">
              <LogoMark className="size-6" />
              <span className="text-xl font-medium tracking-tight">LUMINA</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              Lumina provides premium clarity on global events and cosmic wonders
              — share a single, glass-clear view of the world with the people who
              need to see it most.
            </p>

            {/* Newsletter */}
            <form onSubmit={subscribe} className="mt-6 max-w-sm" noValidate>
              <label
                htmlFor="footer-email"
                className="text-xs uppercase tracking-[0.2em] text-white/45"
              >
                Stay in the light
              </label>
              <div className="mt-2 flex items-center gap-2">
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    setDone(false)
                  }}
                  placeholder="you@team.com"
                  className="h-11 w-full rounded-xl border border-white/20 bg-white/5 px-3 text-sm text-white outline-none transition-[box-shadow] placeholder:text-white/35 focus-visible:ring-2 focus-visible:ring-white/40"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl bg-white text-[#0a0f24] transition-transform duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                >
                  <ArrowRight className="size-4" />
                </button>
              </div>
              {done && (
                <p className="mt-2 text-xs text-[var(--color-aqua)]">
                  Subscribed — welcome aboard.
                </p>
              )}
            </form>
          </div>

          {/* Link columns */}
          <div className="md:col-span-7">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.title}>
                  <h4 className="text-sm font-medium text-white">
                    {col.title}
                  </h4>
                  <ul className="mt-4 space-y-2.5">
                    {col.links.map((link) => (
                      <li key={link}>
                        <a
                          href={`#${slug(link)}`}
                          className="cursor-pointer text-sm text-white/55 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 md:flex-row">
          <p className="text-xs text-white/45">
            © {new Date().getFullYear()} Lumina, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            {[
              { icon: Share2, label: "Share" },
              { icon: AtSign, label: "Email" },
              { icon: Rss, label: "Blog" },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#top"
                aria-label={label}
                className="grid size-9 cursor-pointer place-items-center rounded-xl glass text-white/65 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </motion.footer>
    </div>
  )
}
