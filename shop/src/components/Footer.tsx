import { Camera, Leaf, Mail } from "lucide-react"
import { NAV_LINKS } from "@/data"
import { Daisy } from "./Daisy"

const COLUMNS = [
  {
    title: "The Field",
    links: ["Our meadows", "Sustainability", "Distillation", "Seed paper"],
  },
  {
    title: "Shop",
    links: ["Eau So Fresh", "Eau So Sweet", "Eau So Extra", "Gift sets"],
  },
  {
    title: "Care",
    links: ["Shipping", "Refills", "Returns", "Contact"],
  },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest-deep pt-20 pb-10 text-petal">
      <Daisy className="anim-drift pointer-events-none absolute -left-12 top-10 h-48 w-48 opacity-10" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2 font-display text-2xl font-semibold cursor-pointer"
            >
              <Daisy className="h-9 w-9 anim-spin-slow" />
              Wild<span className="text-pollen">Daisy</span>
            </button>
            <p className="mt-4 max-w-xs text-petal/70">
              Botanical perfume grown in rewilded meadows and bottled by hand.
              Fragrance the way nature intended — alive.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
                }}
                aria-label="Email us"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-petal/25 text-petal transition-colors hover:bg-pollen hover:text-bark cursor-pointer"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault()
                  window.scrollTo({ top: 0, behavior: "smooth" })
                }}
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-petal/25 text-petal transition-colors hover:bg-pollen hover:text-bark cursor-pointer"
              >
                <Camera className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-pollen">
                  {c.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#scents"
                        onClick={(e) => {
                          e.preventDefault()
                          const id =
                            l === "Contact" ? "#contact" : l === "Shipping" || l === "Refills" || l === "Returns" ? "#journal" : "#scents"
                          document.querySelector(id)?.scrollIntoView({ behavior: "smooth" })
                        }}
                        className="text-sm text-petal/70 transition-colors hover:text-petal cursor-pointer"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-petal/15 pt-6 sm:flex-row">
          <p className="text-xs text-petal/60">
            © {new Date().getFullYear()} Wild Daisy Fragrances. Grown, not manufactured.
          </p>
          <p className="flex items-center gap-2 text-xs text-petal/60">
            <Leaf className="h-3.5 w-3.5 text-pollen" />
            One tree planted with every bottle.
          </p>
          <nav className="flex gap-4">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector(l.href)?.scrollIntoView({ behavior: "smooth" })
                }}
                className="text-xs text-petal/60 transition-colors hover:text-pollen cursor-pointer"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
