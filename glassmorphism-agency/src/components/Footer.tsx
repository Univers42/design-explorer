import { Sparkles } from "lucide-react"

const cols: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Studio",
    links: [
      { label: "Services", href: "#services" },
      { label: "Work", href: "#work" },
      { label: "Process", href: "#process" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#top" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
      { label: "Careers", href: "#contact" },
    ],
  },
  {
    title: "Social",
    links: [
      { label: "Twitter / X", href: "#" },
      { label: "Dribbble", href: "#" },
      { label: "LinkedIn", href: "#" },
      { label: "GitHub", href: "#" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5 px-5 pb-10 pt-16">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[120%] -translate-x-1/2 rounded-full opacity-30 blur-3xl [background:radial-gradient(circle,var(--g2),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <a
              href="#top"
              className="flex w-fit cursor-pointer items-center gap-2 text-lg font-semibold tracking-tight"
            >
              <span className="grid size-8 place-items-center rounded-xl brand-gradient text-white glow-purple">
                <Sparkles className="size-4" />
              </span>
              Auralis
            </a>
            <p className="mt-4 max-w-xs text-sm text-white/55">
              A design & engineering studio turning bold ideas into digital
              reality.
            </p>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-white/80">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="cursor-pointer text-sm text-white/55 transition-colors hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 text-sm text-white/45 md:flex-row">
          <p>© {new Date().getFullYear()} Auralis Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="cursor-pointer transition-colors hover:text-white">
              Privacy
            </a>
            <a href="#" className="cursor-pointer transition-colors hover:text-white">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
