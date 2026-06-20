import { Shield, Lock } from "./Icons"

const cols = [
  { title: "Product", links: ["Pricing", "Security", "Customers", "Changelog", "Status"] },
  { title: "Company", links: ["About", "Careers", "Trust center", "Press", "Contact"] },
  { title: "Resources", links: ["Documentation", "API", "Compliance", "DPA", "Privacy"] },
]

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)] bg-[var(--color-paper)] py-14">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-[var(--color-navy)] text-white">
                <Shield width={18} height={18} className="text-[var(--color-gold-bright)]" />
              </span>
              <span className="font-[var(--font-display)] text-[1.35rem] font-600 text-[var(--color-navy)]">
                Forma<span className="text-[var(--color-brand)]">AI</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-[0.95rem] leading-relaxed text-[var(--color-muted)]">
              Enterprise-grade design tooling, trusted by teams who can&rsquo;t
              afford to gamble on uptime or security.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <span className="trust-badge h-10 text-[0.74rem]">
                <Shield width={15} height={15} className="text-[var(--color-verify)]" /> SOC 2
              </span>
              <span className="trust-badge h-10 text-[0.74rem]">
                <Lock width={15} height={15} className="text-[var(--color-brand)]" /> ISO 27001
              </span>
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="font-[var(--font-sans)] text-[0.8rem] font-700 uppercase tracking-[0.14em] text-[var(--color-navy)]">
                {c.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      className="font-[var(--font-body)] text-[0.95rem] text-[var(--color-muted)] transition-colors hover:text-[var(--color-brand)]"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--color-line)] pt-7 text-[0.88rem] text-[var(--color-muted)] sm:flex-row">
          <p>© 2026 Forma AI, Inc. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#top" className="hover:text-[var(--color-brand)]">Terms</a>
            <a href="#top" className="hover:text-[var(--color-brand)]">Privacy</a>
            <a href="#trust" className="hover:text-[var(--color-brand)]">Trust center</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
