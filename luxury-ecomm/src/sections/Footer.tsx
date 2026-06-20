import { ArrowUp } from "lucide-react"

const COLS = [
  {
    title: "The House",
    links: ["About MAISON ÉCLAT", "The Atelier", "Sustainability", "Careers"],
  },
  {
    title: "Shop",
    links: ["Ready-to-Wear", "Accessories", "Made-to-Measure", "Gift Cards"],
  },
  {
    title: "Client Care",
    links: ["Shipping & Returns", "Size Guide", "Book an Appointment", "Contact"],
  },
]

export function Footer() {
  return (
    <footer className="bg-paper">
      {/* Big masthead band */}
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-8 border-b border-rule pb-10 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="display text-[clamp(2.8rem,9vw,8rem)] font-black leading-[0.85] text-ink">
            MAISON
            <br />
            ÉCLAT<span className="text-accent">.</span>
          </h2>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="btn-outline-ink group flex cursor-pointer items-center gap-2 self-start px-6 py-3.5"
          >
            Back to the cover
            <ArrowUp size={14} className="transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-8 py-10 md:grid-cols-4">
          {COLS.map((c) => (
            <div key={c.title}>
              <p className="folio mb-4">{c.title}</p>
              <ul className="flex flex-col gap-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#collection" className="ed-link text-sm text-ink-soft hover:text-ink">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="folio mb-4">Follow</p>
            <ul className="flex flex-col gap-2.5">
              {["Instagram", "Pinterest", "Substack", "TikTok"].map((l) => (
                <li key={l}>
                  <a href="#journal" className="ed-link text-sm text-ink-soft hover:text-ink">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Colophon */}
        <div className="flex flex-col gap-3 border-t border-rule pt-6 text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em]">
            © MMXXVI Maison Éclat — Vol. XII, The Editorial Issue
          </p>
          <div className="flex items-center gap-5">
            {["Privacy", "Terms", "Cookies"].map((l) => (
              <a
                key={l}
                href="#faq"
                className="ed-link font-mono text-[0.66rem] uppercase tracking-[0.18em] hover:text-ink"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
