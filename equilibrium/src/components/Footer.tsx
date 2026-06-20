import { Infinity as InfinityIcon } from "lucide-react"
import { FOOTER_LINKS } from "@/data"

export default function Footer() {
  return (
    <footer className="border-t-[1.5px] border-ink bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* colophon */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2">
              <span className="grid size-8 place-items-center border-[1.5px] border-paper bg-paper text-ink">
                <InfinityIcon size={17} strokeWidth={2} />
              </span>
              <span className="font-display text-xl font-semibold">
                Equilibrium
              </span>
            </div>
            <p className="mt-4 max-w-sm font-body leading-relaxed text-paper/70">
              A slow-living companion, printed on digital paper. High contrast,
              matte, distraction-free — built for people who would rather read
              their days than scroll them.
            </p>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-paper/50">
              Set in Newsreader &amp; Spectral · Printed in ink
            </p>
          </div>

          {/* link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {Object.entries(FOOTER_LINKS).map(([heading, items]) => (
              <div key={heading}>
                <h4 className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-paper/50">
                  {heading}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {items.map((it) => (
                    <li key={it}>
                      <a
                        href="#top"
                        className="font-body text-paper/80 transition-none hover:text-paper hover:underline hover:decoration-stamp hover:decoration-2 hover:underline-offset-4"
                      >
                        {it}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-paper/20 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-paper/50">
            © {new Date().getFullYear()} Equilibrium Press. All quiet rights
            reserved.
          </p>
          <p className="flex gap-5 font-mono text-xs text-paper/50">
            <a href="#top" className="hover:text-paper">
              Privacy
            </a>
            <a href="#top" className="hover:text-paper">
              Terms
            </a>
            <a href="#top" className="hover:text-paper">
              On Slow Tech
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
