import { Sparkles, Send, AtSign, MessageCircle } from "lucide-react"
import { navLinks } from "@/data"

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="px-3 pb-6 sm:px-6">
      <div className="clay mx-auto max-w-6xl rounded-[44px] p-8 sm:p-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <span
                className="clay-chip flex h-11 w-11 items-center justify-center rounded-2xl text-white"
                style={{ ["--c1" as string]: "#c4b5fd", ["--c2" as string]: "#8b5cf6" }}
              >
                <Sparkles className="h-5 w-5" strokeWidth={2.4} />
              </span>
              <span className="font-display text-xl font-700 text-clay-ink">
                Stellar Launch
              </span>
            </div>
            <p className="mt-4 text-sm font-500 leading-relaxed text-clay-muted">
              The awards bridging visions with reality — helping ventures soar up
              to the stars, one launch at a time.
            </p>
            <div className="mt-6 flex gap-3">
              {[Send, AtSign, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="clay-soft squish flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl text-clay-violet-deep"
                  aria-label="Social link"
                >
                  <Icon className="h-5 w-5" strokeWidth={2.2} />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs font-700 uppercase tracking-[0.24em] text-clay-muted">
              Explore
            </span>
            {navLinks.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="cursor-pointer text-left text-sm font-600 text-clay-ink transition-colors hover:text-clay-violet-deep"
              >
                {l.label}
              </button>
            ))}
          </div>

          <div className="clay-soft rounded-[32px] p-6">
            <h3 className="font-display text-lg font-700 text-clay-ink">
              Ready to launch?
            </h3>
            <p className="mt-2 max-w-xs text-sm font-500 text-clay-muted">
              Entries close 30 days after launch. Don&apos;t miss your shot.
            </p>
            <button
              onClick={() => go("#entry")}
              className="clay-btn mt-4 w-full cursor-pointer rounded-2xl px-6 py-3 text-sm font-700"
            >
              Send your entry
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-clay-violet/10 pt-6 text-xs font-500 text-clay-muted sm:flex-row">
          <span>© {new Date().getFullYear()} Stellar Launch Awards. All rights reserved.</span>
          <span className="flex gap-5">
            <a href="#" onClick={(e) => e.preventDefault()} className="cursor-pointer hover:text-clay-ink">Privacy</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="cursor-pointer hover:text-clay-ink">Terms</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
