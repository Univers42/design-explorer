import { Bird, Code2, MessageCircle } from "lucide-react"
import { navLinks } from "@/data"

const social = [
  { icon: Bird, label: "Twitter", href: "#" },
  { icon: Code2, label: "GitHub", href: "#" },
  { icon: MessageCircle, label: "Discord", href: "#" },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[rgba(255,113,206,0.2)] bg-[#0a0014]">
      <div className="vapor-grid opacity-30" />
      <div className="relative mx-auto max-w-[1200px] px-6 py-16 md:px-10">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <a
              href="#top"
              className="font-display text-2xl font-extrabold tracking-[0.18em]"
            >
              <span className="text-sunset">EOS</span>
              <span className="ml-1 font-mono text-xl text-[var(--color-vapor-cyan)] glow-cyan">
                //
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-white/55">
              The base layer for creators who move with purpose. Web3 at the
              speed of experience.
            </p>
            <div className="mt-6 flex gap-3">
              {social.map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-[var(--color-vapor-cyan)] hover:text-[var(--color-vapor-cyan)] hover:shadow-[0_0_14px_rgba(1,205,254,0.4)]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          </div>

          <nav className="flex flex-col gap-3">
            <span className="font-mono text-base uppercase tracking-widest text-[var(--color-vapor-pink)]">
              {"// navigate"}
            </span>
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-sm text-white/60 transition-colors hover:text-[var(--color-vapor-cyan)]"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#waitlist"
              className="text-sm text-white/60 transition-colors hover:text-[var(--color-vapor-cyan)]"
            >
              Join Waitlist
            </a>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center md:flex-row md:text-left">
          <p className="font-mono text-base text-white/40">
            © 2026 EOS NETWORK — all signals reserved
          </p>
          <p className="font-mono text-base text-white/40">
            made for the future ▲ retrowave edition
          </p>
        </div>
      </div>
    </footer>
  )
}
