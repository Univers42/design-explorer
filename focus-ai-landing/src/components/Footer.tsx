import { Orbit, AtSign, Globe, MessageCircle } from "lucide-react"
import { NAV } from "@/data"

const socials = [
  { icon: AtSign, label: "Email" },
  { icon: MessageCircle, label: "Community" },
  { icon: Globe, label: "Website" },
]

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="relative border-t border-border/60 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="relative grid size-9 place-items-center rounded-xl bg-surface-2">
                <span className="absolute inset-0 rounded-xl fx-sheen opacity-60 blur-[2px]" />
                <Orbit className="relative size-5" />
              </span>
              <span className="font-display text-lg font-bold">
                Focus<span className="text-kinetic">AI</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              The motion-native focus companion. Read your momentum, silence the noise,
              choreograph your deepest work.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#top"
                  aria-label={s.label}
                  className="grid size-10 place-items-center rounded-xl glass transition-transform duration-300 hover:scale-110 hover:border-white/25"
                >
                  <s.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <nav className="flex flex-wrap gap-x-10 gap-y-3">
            {NAV.map((item) => (
              <button
                key={item.href}
                onClick={() => go(item.href)}
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => go("#contact")}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              Waitlist
            </button>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-7 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Focus AI. Attention, in motion.</p>
          <p className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-lime animate-pulse-ring" />
            All systems flowing
          </p>
        </div>
      </div>
    </footer>
  )
}
