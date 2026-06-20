import { NAV_LINKS } from "@/data"

const COLS = [
  {
    title: "Product",
    links: ["Features", "Pricing", "Integrations", "Changelog"],
  },
  { title: "Company", links: ["About", "Careers", "Blog", "Press"] },
  { title: "Legal", links: ["Privacy", "Terms", "Security", "DPA"] },
]

export function Footer() {
  return (
    <footer className="border-t-[1.5px] border-ink bg-ink text-paper">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20">
        {/* Oversized brand statement */}
        <a href="#top" className="block">
          <span className="type-giant block text-[clamp(3.5rem,15vw,12rem)] leading-none text-paper">
            Clear<span className="text-vermillion">Invoice</span>
          </span>
        </a>

        <div className="mt-16 grid grid-cols-2 gap-10 border-t border-paper/20 pt-12 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <p className="overline text-paper/50">Navigate</p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-paper/80 transition-colors hover:text-vermillion"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {COLS.map((c) => (
            <div key={c.title}>
              <p className="overline text-paper/50">{c.title}</p>
              <ul className="mt-5 space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      className="text-sm text-paper/80 transition-colors hover:text-vermillion"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-paper/20 pt-8 sm:flex-row sm:items-center">
          <p className="overline text-paper/40">
            © {new Date().getFullYear()} ClearInvoice — billing, brutally simple.
          </p>
          <p className="overline text-paper/40">Made for people who hate admin</p>
        </div>
      </div>
    </footer>
  )
}
