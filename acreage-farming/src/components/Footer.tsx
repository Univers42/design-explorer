import { LeafMark } from "./Leaf"
import { navLinks } from "@/data"

const columns = [
  {
    title: "Platform",
    links: ["Soil intelligence", "Canopy mapping", "Microclimate", "Regen score"],
  },
  {
    title: "Growers",
    links: ["Field walks", "Knowledge garden", "Case studies", "Agronomists"],
  },
  {
    title: "Acreage",
    links: ["Our roots", "Careers", "Press", "Sustainability"],
  },
]

export function Footer() {
  return (
    <footer className="relative mt-8 px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="grain relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-bark px-6 py-14 text-cream/80 sm:px-12">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="blob absolute -right-20 -top-16 size-72 bg-moss/25 blur-3xl" />
          <div className="blob-2 absolute -left-24 bottom-0 size-72 bg-earth/30 blur-3xl" />
        </div>

        <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a
              href="#top"
              className="flex items-center gap-2.5 font-serif text-xl font-semibold text-cream"
            >
              <span className="grid size-9 place-items-center rounded-[0.9rem] bg-moss text-cream">
                <LeafMark className="size-5" fill="#f4f1e8" />
              </span>
              Acreage
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/70">
              Regenerative agritech that listens to the land — so every acre
              yields more while giving back to the earth beneath it.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="cursor-pointer rounded-full border border-cream/15 px-3 py-1.5 text-xs font-medium text-cream/75 transition-colors hover:border-cream/40 hover:text-cream"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {columns.map((c) => (
            <div key={c.title}>
              <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-cream">
                {c.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      className="cursor-pointer text-sm text-cream/70 transition-colors hover:text-cream"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="vein relative my-9 opacity-30" />

        <div className="relative flex flex-col items-center justify-between gap-3 text-xs text-cream/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Acreage Farming Co. Grown, not built.</p>
          <div className="flex gap-5">
            <a href="#top" className="cursor-pointer hover:text-cream">
              Privacy
            </a>
            <a href="#top" className="cursor-pointer hover:text-cream">
              Terms
            </a>
            <a href="#top" className="cursor-pointer hover:text-cream">
              Carbon report
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
