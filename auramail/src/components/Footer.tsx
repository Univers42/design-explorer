import { Logo } from "./Brand"
import { NAV_LINKS } from "@/data"

const columns = [
  {
    title: "PRODUCT",
    links: ["Features", "Pricing", "Changelog", "Roadmap", "Download"],
  },
  {
    title: "COMPANY",
    links: ["Manifesto", "Blog", "Careers", "Press", "Contact"],
  },
  {
    title: "LEGAL",
    links: ["Privacy", "Terms", "Security", "DPA", "Status"],
  },
]

export function Footer() {
  return (
    <footer className="border-t-[3px] border-black bg-black text-white">
      {/* giant brutalist wordmark band */}
      <div className="overflow-hidden border-b-[3px] border-black">
        <div className="px-4 py-6 text-center">
          <span className="font-display text-[clamp(3rem,16vw,12rem)] font-bold uppercase leading-none tracking-brutal text-stroke-paper">
            AURAMAIL
          </span>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.4fr_2fr]">
        <div>
          <div className="[&_*]:text-white">
            <Logo />
          </div>
          <p className="mt-5 max-w-xs font-mono text-sm text-white/60">
            The brutally fast AI email client. Built for people who'd rather be
            doing literally anything else.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 border-[3px] border-[var(--accent-green)] px-3 py-1.5 font-mono text-xs font-bold uppercase text-[var(--accent-green)]">
            <span className="h-2.5 w-2.5 bg-[var(--accent-green)]" /> All systems operational
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-mono text-xs font-bold uppercase tracking-tight text-[var(--accent-yellow)]">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => {
                  const match = NAV_LINKS.find(
                    (n) => n.label.toLowerCase() === l.toLowerCase()
                  )
                  const href = match
                    ? match.href
                    : l === "Download"
                      ? "#download"
                      : "#top"
                  return (
                    <li key={l}>
                      <a
                        href={href}
                        className="cursor-pointer font-mono text-sm text-white/70 underline-offset-4 transition-none hover:text-[var(--accent-yellow)] hover:underline"
                      >
                        {l}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t-[3px] border-white/20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 font-mono text-xs uppercase text-white/50 sm:flex-row sm:px-6">
          <span>© {new Date().getFullYear()} AuraMail Labs. Built raw.</span>
          <span className="flex items-center gap-2">
            Made with hard borders &amp; no regrets
          </span>
        </div>
      </div>
    </footer>
  )
}
