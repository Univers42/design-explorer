import { Layers } from "lucide-react"
import { NAV_LINKS } from "@/data"

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="relative bg-[#070f20] py-14 text-white">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-2 font-akshar text-xl font-medium tracking-wider">
            <span className="grid size-8 place-items-center rounded-lg bg-[linear-gradient(135deg,#1f6feb,#15c8e0)] elev-2">
              <Layers className="size-4" />
            </span>
            NEXUS
          </div>
          <p className="mt-4 max-w-xs text-sm text-white/55">
            We drive companies beyond their biggest obstacles — IT strategy,
            digital innovation, and custom-built technology platforms.
          </p>
        </div>

        <div className="lg:col-span-3">
          <p className="font-akshar text-xs uppercase tracking-[0.14em] text-white/40">
            Navigate
          </p>
          <ul className="mt-4 space-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <button
                  onClick={() => go(l.href)}
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <p className="font-akshar text-xs uppercase tracking-[0.14em] text-white/40">
            Stay in the loop
          </p>
          <p className="mt-4 text-sm text-white/55">
            Quarterly notes on enterprise architecture and platform engineering.
          </p>
          <button
            onClick={() => go("#contact")}
            className="mt-4 rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 font-akshar text-sm uppercase tracking-[0.06em] text-white transition-all hover:bg-white hover:text-primary"
          >
            Get in touch
          </button>
        </div>
      </div>

      <div className="mx-auto mt-12 flex w-full max-w-7xl flex-col items-center justify-between gap-3 border-t border-white/10 px-4 pt-6 text-xs text-white/40 sm:flex-row sm:px-6">
        <p>© {new Date().getFullYear()} NEXUS IT Solutions. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#home" className="transition-colors hover:text-white/70">
            Privacy
          </a>
          <a href="#home" className="transition-colors hover:text-white/70">
            Terms
          </a>
          <a href="#home" className="transition-colors hover:text-white/70">
            Security
          </a>
        </div>
      </div>
    </footer>
  )
}
