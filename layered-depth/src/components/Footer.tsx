import { ArrowUp } from "lucide-react"
import { NAV_LINKS } from "@/data"

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#0b0a08]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="flex flex-col justify-between gap-12 lg:flex-row">
          <div className="max-w-sm">
            <a
              href="#top"
              className="flex items-center gap-2.5 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-brass"
            >
              <span className="grid size-8 place-items-center rounded-sm border border-brass/50 font-display text-sm text-brass">
                Q
              </span>
              <span className="font-display text-lg tracking-[0.3em] text-bone">
                QELORA
              </span>
            </a>
            <p className="mt-5 leading-relaxed text-bone/55">
              An architecture studio composing light, mass and shadow into spaces
              that hold time. Lisbon, building across Europe.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-12 sm:grid-cols-3">
            <nav className="flex flex-col gap-3">
              <span className="mb-1 text-xs tracking-[0.25em] text-brass/70 uppercase">
                Studio
              </span>
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-sm text-bone/60 transition-colors hover:text-brass"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <nav className="flex flex-col gap-3">
              <span className="mb-1 text-xs tracking-[0.25em] text-brass/70 uppercase">
                Connect
              </span>
              {["Instagram", "LinkedIn", "Dezeen", "Archello"].map((s) => (
                <a
                  key={s}
                  href="#contact"
                  className="text-sm text-bone/60 transition-colors hover:text-brass"
                >
                  {s}
                </a>
              ))}
            </nav>

            <nav className="flex flex-col gap-3">
              <span className="mb-1 text-xs tracking-[0.25em] text-brass/70 uppercase">
                Legal
              </span>
              {["Imprint", "Privacy", "Terms"].map((s) => (
                <a
                  key={s}
                  href="#top"
                  className="text-sm text-bone/60 transition-colors hover:text-brass"
                >
                  {s}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs tracking-wide text-bone/40">
            © {new Date().getFullYear()} Qelora Arquitectura. All rights reserved.
          </p>
          <a
            href="#top"
            className="group inline-flex cursor-pointer items-center gap-2 rounded-sm text-xs tracking-[0.2em] text-bone/50 uppercase transition-colors hover:text-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass"
          >
            Back to top
            <ArrowUp className="size-4 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
