import { navItems } from "@/data"

const cols = [
  { title: "Product", links: ["Technology", "Security", "Capacity", "Pricing"] },
  { title: "Company", links: ["About", "Careers", "Status", "Blog"] },
  { title: "Legal", links: ["Privacy", "Terms", "DPA", "Residency"] },
]

export function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto max-w-[1180px] px-4 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div
              className="glass-pill inline-block rounded-full px-3 py-[9px] text-[12px] uppercase tracking-[0.12em] text-ink"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              NIMBUS GRID
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted">
              Secure cloud storage capacity, layered across depth planes for the
              systems your business actually runs on.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <div className="mono mb-4 text-[11px] uppercase tracking-widest text-accent">
                {c.title}
              </div>
              <ul className="space-y-2.5">
                {c.links.map((l) => {
                  const match = navItems.find((n) => n.label === l)
                  return (
                    <li key={l}>
                      <a
                        href={match ? match.href : "#top"}
                        className="text-sm text-muted transition-colors hover:text-ink"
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
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
          <span className="mono text-xs text-muted">
            © {new Date().getFullYear()} Nimbus Grid, Inc. All rights reserved.
          </span>
          <span className="mono text-xs text-muted">
            Built on a 4-level elevation grid.
          </span>
        </div>
      </div>
    </footer>
  )
}
