import { Sparkles, Globe, AtSign, Send, Rss } from "lucide-react"

const cols = [
  {
    title: "Product",
    links: ["Daily brief", "Deep insights", "Launch radar", "Playbooks"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Press", "Contact"],
  },
  {
    title: "Resources",
    links: ["Blog", "Model leaderboard", "Help center", "API docs"],
  },
]

const socials = [
  { icon: AtSign, label: "Follow us" },
  { icon: Globe, label: "Website" },
  { icon: Send, label: "Newsletter" },
  { icon: Rss, label: "RSS" },
]

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 px-5 pb-10 pt-16">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <a href="#top" className="flex items-center gap-2 font-display text-lg font-700">
            <span className="grid size-8 place-items-center rounded-xl aurora-fill text-ink">
              <Sparkles className="size-4" />
            </span>
            <span className="aurora-text">Keep&nbsp;Ahead</span>
            <sup className="text-[10px] text-fg-dim-2">®</sup>
          </a>
          <p className="mt-4 max-w-xs text-sm text-fg-muted">
            Your edge in the AI revolution — distilled into one ranked brief,
            every morning.
          </p>
          <div className="mt-5 flex gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href="#cta"
                aria-label={s.label}
                className="grid size-9 cursor-pointer place-items-center rounded-xl border border-white/10 text-fg-muted transition-colors hover:border-aurora-cyan/50 hover:text-aurora-cyan"
              >
                <s.icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        {cols.map((col) => (
          <div key={col.title}>
            <h4 className="font-display text-sm font-600 text-fg">{col.title}</h4>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l}>
                  <a
                    href="#cta"
                    className="text-sm text-fg-muted transition-colors hover:text-fg"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-fg-dim-2 sm:flex-row">
        <span>© {new Date().getFullYear()} Keep Ahead. All rights reserved.</span>
        <div className="flex gap-5">
          <a href="#cta" className="transition-colors hover:text-fg">Privacy</a>
          <a href="#cta" className="transition-colors hover:text-fg">Terms</a>
          <a href="#cta" className="transition-colors hover:text-fg">Cookies</a>
        </div>
      </div>
    </footer>
  )
}
