import { LogoMark } from "@/components/LogoMark"

const COLUMNS = [
  {
    title: "product",
    links: [
      { label: "products", href: "#products" },
      { label: "offerings", href: "#offerings" },
      { label: "pricing", href: "#pricing" },
      { label: "faq", href: "#faq" },
    ],
  },
  {
    title: "company",
    links: [
      { label: "mission", href: "#mission" },
      { label: "contact", href: "#contact" },
      { label: "careers", href: "#contact" },
      { label: "press", href: "#contact" },
    ],
  },
  {
    title: "trust",
    links: [
      { label: "security", href: "#mission" },
      { label: "compliance", href: "#mission" },
      { label: "status", href: "#" },
      { label: "privacy", href: "#" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black px-5 py-16 sm:px-6 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a
              href="#top"
              className="inline-flex cursor-pointer items-center gap-2"
            >
              <LogoMark className="h-6 w-6 text-white" />
              <span className="text-base font-medium tracking-tight">
                guardnet
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm font-light text-white/55">
              Privacy infrastructure for the network age. We hold each file with
              supreme care, granting users safety in all place.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs tracking-[0.2em] text-white/40 uppercase">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="cursor-pointer text-sm font-light text-white/65 transition-colors hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} guardnet. all rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="size-1.5 animate-pulse rounded-full bg-signal" />
            <span>all systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
