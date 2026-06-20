import { AtSign, Globe, Share2 } from "lucide-react"

const COLS = [
  { h: "Product", links: ["Features", "Pricing", "Security", "Changelog"] },
  { h: "Company", links: ["About", "Careers", "Blog", "Press"] },
  { h: "Support", links: ["Help center", "Status", "Contact", "API docs"] },
]

export function Footer({ onCta }: { onCta: () => void }) {
  return (
    <footer className="bg-[#00041f] px-6 py-16 text-white md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a
              href="#top"
              className="tactile inline-block font-manrope text-2xl font-semibold"
            >
              veloce<span className="brand-grad">.</span>
            </a>
            <p className="mt-4 max-w-xs font-inter text-sm text-white/55">
              Fast payments, your way at lightspeed. Built on micro-interactions
              you can feel.
            </p>
            <div className="mt-6 flex gap-3">
              {[AtSign, Globe, Share2].map((Icon, i) => (
                <button
                  key={i}
                  onClick={onCta}
                  aria-label="Social link"
                  className="tactile grid h-10 w-10 place-items-center rounded-full border border-white/12 text-white/70 hover:border-white/40 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>
          {COLS.map((c) => (
            <div key={c.h}>
              <p className="font-manrope text-sm font-semibold">{c.h}</p>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <button
                      onClick={onCta}
                      className="font-inter text-sm text-white/55 transition-colors duration-150 hover:text-white"
                    >
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="font-inter text-sm text-white/45">
            © {new Date().getFullYear()} Veloce Finance. All rights reserved.
          </p>
          <div className="flex gap-5">
            <button
              onClick={onCta}
              className="font-inter text-sm text-white/45 hover:text-white"
            >
              Privacy
            </button>
            <button
              onClick={onCta}
              className="font-inter text-sm text-white/45 hover:text-white"
            >
              Terms
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
