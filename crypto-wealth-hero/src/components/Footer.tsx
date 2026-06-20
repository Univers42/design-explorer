import { nav } from "@/data"

function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-end gap-[3px] rounded-[4px] border-2 border-paper bg-ink p-[5px]">
        <span className="h-[40%] w-1/3 bg-blue" />
        <span className="h-[65%] w-1/3 bg-amber" />
        <span className="h-full w-1/3 bg-emerald" />
      </span>
      <span className="font-display text-xl font-bold tracking-tight text-paper">
        Coinflat
      </span>
    </span>
  )
}

export function Footer() {
  return (
    <footer className="rule-t bg-ink px-4 py-14 text-paper sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm font-medium text-paper/70">
              The flat-design crypto wealth platform. Build crypto wealth,
              flat-out simple.
            </p>
          </div>

          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-amber">
              Product
            </p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="flat-transition text-sm font-semibold text-paper/80 hover:text-amber"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-amber">
              Company
            </p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {["About", "Security", "Careers", "Contact"].map((l) => (
                <li key={l}>
                  <a
                    href="#top"
                    className="flat-transition text-sm font-semibold text-paper/80 hover:text-amber"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t-2 border-paper/20 pt-6 sm:flex-row sm:items-center">
          <p className="text-sm font-semibold text-paper/60">
            © {new Date().getFullYear()} Coinflat. Crypto is volatile — invest
            responsibly.
          </p>
          <div className="flex gap-2">
            {["BTC", "ETH", "SOL", "USDC"].map((c) => (
              <span
                key={c}
                className="rounded-[4px] border-2 border-paper/30 px-2.5 py-1 text-xs font-extrabold text-paper/70"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
