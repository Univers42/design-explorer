import { BookOpen } from "lucide-react"
import { NAV_LINKS } from "@/data"

export function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="px-3 pb-5 sm:px-5">
      <div className="glass glass-sheen mx-auto max-w-6xl rounded-[2rem] px-7 py-10 sm:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-sm">
            <a href="#top" className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-violet to-fuchsia text-white">
                <BookOpen className="size-4.5" />
              </span>
              <span className="font-serif text-lg font-bold tracking-tight">
                Book Hero
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              A luminous debut by Mara Voss. The first novel of the Vellmire
              trilogy — read it through the glass.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className="cursor-pointer text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/50 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Vellmire Press. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Crafted in frosted glass
            <span className="inline-block size-2 rounded-full bg-gradient-to-br from-violet to-teal" />
          </p>
        </div>
      </div>
    </footer>
  )
}
