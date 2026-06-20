import { NAV_LINKS } from "@/data"
import { Squiggle } from "@/components/Shapes"

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1100px] px-4 py-14 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center border-[3px] border-paper bg-duogreen text-lg">
                <span aria-hidden>🦉</span>
              </span>
              <span className="text-xl font-black lowercase text-paper">duolingo</span>
              <span className="border-[2px] border-paper px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.18em]">
                Style Guide
              </span>
            </div>
            <p className="mt-4 text-sm font-semibold text-paper/70">
              A Memphis-flavoured reference for the world&apos;s most playful
              language-learning design system.
            </p>
            <Squiggle className="mt-5" color="#ffce5c" size={120} />
          </div>

          <nav className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-3">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-extrabold uppercase tracking-wider text-paper/80 transition-colors hover:text-myellow"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#join"
              className="text-sm font-extrabold uppercase tracking-wider text-paper/80 transition-colors hover:text-myellow"
            >
              Join
            </a>
            <a
              href="#top"
              className="text-sm font-extrabold uppercase tracking-wider text-paper/80 transition-colors hover:text-myellow"
            >
              Back to top
            </a>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t-[3px] border-dashed border-paper/40 pt-6 text-xs font-bold text-paper/60 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} duolingo design — style guide demo.</span>
          <span className="font-mono uppercase tracking-widest">
            Memphis Design · Nunito · 8px grid
          </span>
        </div>
      </div>
    </footer>
  )
}
