import { Leaf, MapPin, Mail, Phone } from "lucide-react"

const COLS = [
  {
    title: "Solutions",
    links: ["Photovoltaic", "EV charging", "Home storage", "Small wind"],
  },
  {
    title: "Company",
    links: ["Our process", "Packages", "Carbon report", "Careers"],
  },
  {
    title: "Support",
    links: ["FAQ", "Servicing", "Warranty", "Contact"],
  },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-cream-deep">
      <div className="grain mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="relative z-[2] grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-leaf bg-olive text-primary-foreground shadow-soft">
                <Leaf className="h-4 w-4" />
              </span>
              <span className="font-serif text-xl font-semibold text-bark">
                EcoVolta
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Renewable power for tomorrow — solar, storage and EV charging,
              surveyed by hand and serviced for life.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-terracotta" />
                4521 Sunvalley Rd7, USA
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-terracotta" />
                hello@ecovolta.energy
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-terracotta" />
                +1 (555) 018-2200
              </li>
            </ul>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-bark">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#home"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="relative z-[2] mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} EcoVolta. Clean energy, distilled.</p>
          <p className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-olive" />
            Powered by sunlight
          </p>
        </div>
      </div>
    </footer>
  )
}
