import { MASTHEAD, NAV } from "@/data"

export default function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="border-t-[3px] border-ink bg-ink text-paper">
      <div className="mx-auto w-[92%] max-w-[1320px] py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <span
              className="font-serif text-4xl tracking-[-0.02em] text-paper"
              style={{ fontWeight: 700 }}
            >
              {MASTHEAD.name}
            </span>
            <p className="mt-4 max-w-[40ch] font-serif text-xl italic leading-snug text-paper/80">
              {MASTHEAD.tagline}
            </p>
            <p className="label-mono mt-6 text-paper/55">
              {MASTHEAD.edition} · {MASTHEAD.issue} · EST 1997
            </p>
          </div>

          <nav className="md:col-span-3">
            <span className="label-mono text-vermillion">Sections</span>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => go(item.href)}
                    className="ed-link cursor-pointer font-sans text-paper/80 hover:text-paper"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <span className="label-mono text-vermillion">The desk</span>
            <ul className="mt-4 space-y-2.5 font-sans text-paper/80">
              <li>letters@thedispatch.press</li>
              <li>Features Desk, 4th floor</li>
              <li>Filed worldwide</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-paper/20 pt-6 sm:flex-row sm:items-center">
          <span className="label-mono text-paper/55">
            © {new Date().getFullYear()} {MASTHEAD.name}. Set in Libre Bodoni & Public Sans.
          </span>
          <span className="label-mono text-paper/55">Printed on the grid.</span>
        </div>
      </div>
    </footer>
  )
}
