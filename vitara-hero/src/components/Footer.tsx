import { HeartPulse, Globe, Mail, MessageCircle } from "lucide-react"

const COLS = [
  { title: "Product", links: ["Services", "Membership", "MedAI", "Insights"] },
  { title: "Company", links: ["Team", "Careers", "Press", "Contact"] },
  { title: "Resources", links: ["Help center", "Privacy", "Security", "Terms"] },
]

export function Footer() {
  return (
    <footer className="px-6 pb-10 pt-6 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="soft-raised rounded-[2rem] px-7 py-12 md:px-12">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <a href="#home" className="flex items-center gap-2.5">
                <span className="grid size-10 place-items-center rounded-xl soft-raised-sm">
                  <HeartPulse className="size-5 text-soft-blue" strokeWidth={2.25} />
                </span>
                <span className="font-serif text-2xl font-semibold text-ink">Vitara</span>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
                Smart care begins with data + insight. Preventive, personal and
                always in your corner.
              </p>
              <div className="mt-5 flex gap-2.5">
                {[Globe, Mail, MessageCircle].map((Icon, i) => (
                  <a
                    key={i}
                    href="#home"
                    aria-label="Social link"
                    className="soft-raised-sm soft-press grid size-10 cursor-pointer place-items-center rounded-xl text-ink-soft transition-soft hover:text-soft-blue"
                  >
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>

            {COLS.map((c) => (
              <div key={c.title}>
                <h4 className="font-serif text-sm font-bold uppercase tracking-wide text-ink">
                  {c.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#home"
                        className="text-sm text-ink-soft transition-soft hover:text-soft-blue"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--color-border)] pt-6 text-sm text-ink-mute sm:flex-row">
            <p>© {new Date().getFullYear()} Vitara Health, Inc. All rights reserved.</p>
            <p>Built with clinical wisdom + AI.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
