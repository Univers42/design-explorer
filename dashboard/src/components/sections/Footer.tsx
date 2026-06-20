import { Zap, AtSign, Globe, Send } from "lucide-react"
import { navLinks } from "@/data"

const socials = [
  { Icon: AtSign, label: "Mentions", href: "#" },
  { Icon: Globe, label: "Website", href: "#" },
  { Icon: Send, label: "Newsletter", href: "#" },
]

export default function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="pb-8 pt-6">
      <div className="mx-auto max-w-7xl px-4">
        <div className="block block-lg overflow-hidden bg-ink text-paper">
          {/* marquee */}
          <div className="stripes h-5 w-full opacity-40" aria-hidden />

          <div className="grid gap-8 p-8 md:grid-cols-12 md:p-10">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2">
                <span className="flex size-10 items-center justify-center rounded-xl border-[3px] border-paper bg-neon">
                  <Zap className="size-5 text-ink" strokeWidth={3} />
                </span>
                <span className="font-display text-2xl font-bold tracking-tight">
                  PULSE
                </span>
              </div>
              <p className="mt-4 max-w-xs font-medium text-paper/70">
                The loud, block-based command center for live conferences and
                events.
              </p>
              <div className="mt-6 flex items-center gap-3">
                {socials.map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="flex size-11 cursor-pointer items-center justify-center rounded-xl border-[3px] border-paper bg-ink transition-colors hover:bg-purple"
                  >
                    <Icon className="size-5" strokeWidth={2.5} />
                  </a>
                ))}
              </div>
            </div>

            <div className="md:col-span-4">
              <h4 className="label text-xs text-neon">Navigate</h4>
              <ul className="mt-4 grid grid-cols-2 gap-2">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <button
                      onClick={() => go(l.href)}
                      className="cursor-pointer font-display text-sm font-semibold uppercase tracking-wide text-paper/80 transition-colors hover:text-neon"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h4 className="label text-xs text-cyan">Stay in the loop</h4>
              <p className="mt-4 text-sm font-medium text-paper/70">
                Product drops & event tips, monthly.
              </p>
              <button
                onClick={() => go("#contact")}
                className="mt-4 cursor-pointer rounded-xl border-[3px] border-paper bg-neon px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wide text-ink transition-transform hover:-translate-y-0.5"
              >
                Subscribe
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t-[3px] border-paper/20 px-8 py-5 text-xs font-bold uppercase tracking-wide text-paper/60 md:flex-row md:px-10">
            <span>© {new Date().getFullYear()} PULSE Labs. All rights reserved.</span>
            <span className="flex items-center gap-4">
              <a href="#" className="cursor-pointer transition-colors hover:text-neon">
                Privacy
              </a>
              <a href="#" className="cursor-pointer transition-colors hover:text-neon">
                Terms
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
