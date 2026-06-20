import { Hexagon } from "lucide-react"
import { NAV_LINKS } from "@/data"

export default function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="bg-[var(--color-inverse-surface)] px-4 pb-10 pt-16 text-[var(--color-inverse-on-surface)] sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-full bg-[var(--color-inverse-primary)] text-[var(--color-on-primary-container)]">
                <Hexagon className="size-5" strokeWidth={2.4} />
              </span>
              <span className="text-lg font-bold">Atria</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-inverse-on-surface)]/70">
              Adaptive automation machines and the calm, tonal control plane that
              runs them. Built for the modern factory floor.
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-3">
            {NAV_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="cursor-pointer text-left text-sm text-[var(--color-inverse-on-surface)]/70 transition-colors hover:text-[var(--color-inverse-on-surface)]"
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => go("#contact")}
              className="cursor-pointer text-left text-sm text-[var(--color-inverse-on-surface)]/70 transition-colors hover:text-[var(--color-inverse-on-surface)]"
            >
              Request a demo
            </button>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-[var(--color-inverse-on-surface)]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Atria Robotics. All rights reserved.</p>
          <p className="font-mono text-xs">Material You · MD3 · tonal surfaces</p>
        </div>
      </div>
    </footer>
  )
}
