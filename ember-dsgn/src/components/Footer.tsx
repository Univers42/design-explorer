import { ArrowUp } from "lucide-react"

const COLS = [
  {
    title: "Studio",
    links: [
      { label: "Work", href: "#work" },
      { label: "Services", href: "#services" },
      { label: "Process", href: "#process" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Social",
    links: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "Telegram", href: "https://telegram.org" },
      { label: "Dribbble", href: "https://dribbble.com" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-black">
      <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a
              href="#home"
              className="flex w-fit cursor-pointer items-baseline gap-px text-2xl font-[900] uppercase tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60"
            >
              Ember
              <span className="text-ember">.dsgn</span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A digital design studio shaping striking identities through bold
              contrasts and meaningful motion.
            </p>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">
                {col.title}
              </h4>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      {...(l.href.startsWith("http")
                        ? { target: "_blank", rel: "noreferrer noopener" }
                        : {})}
                      className="cursor-pointer text-sm text-white/70 transition-colors hover:text-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-white/40">
            © {new Date().getFullYear()} EMBER.dsgn — London, UK
          </p>
          <a
            href="#home"
            className="group inline-flex cursor-pointer items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-white/60 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60"
          >
            Back to top
            <span className="flex size-7 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-white group-hover:bg-white group-hover:text-black">
              <ArrowUp className="size-3.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
