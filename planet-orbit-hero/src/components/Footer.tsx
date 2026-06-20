import { Orbit } from "lucide-react"
import { NAV_LINKS } from "@/data"

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="relative border-t border-border bg-black/40">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <a href="#top" className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-2">
              <Orbit className="size-4 text-white" />
            </span>
            <span className="text-lg font-semibold tracking-tight">Planet Orbit</span>
          </a>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Cinematic mission control for satellite constellations.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
          {NAV_LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="cursor-pointer text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="border-t border-border py-5">
        <p className="px-5 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Planet Orbit Systems · Built for the void.
        </p>
      </div>
    </footer>
  )
}
