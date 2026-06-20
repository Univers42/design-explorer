import { AtSign, Globe, MessageCircle } from "lucide-react"
import { LogoMark } from "./LogoMark"

const cols = [
  { title: "Product", links: ["Features", "Pricing", "Inbox tour", "Changelog", "Download"] },
  { title: "Company", links: ["About", "Careers", "Press", "Manifesto"] },
  { title: "Resources", links: ["Help center", "Privacy", "Security", "Status"] },
]

const social = [
  { icon: AtSign, label: "X / Twitter" },
  { icon: Globe, label: "GitHub" },
  { icon: MessageCircle, label: "LinkedIn" },
]

export function Footer() {
  return (
    <footer className="relative px-4 pb-10 pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="surface-metal shadow-extrude grain bezel-top rounded-[1.6rem] p-8 sm:p-12">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <LogoMark className="h-8 w-8" />
                <span className="font-display text-xl font-extrabold text-silver-2">Aura</span>
              </div>
              <p className="mt-4 max-w-xs text-sm text-silver/55">
                The AI-native email client that makes your inbox feel like a
                place, not a list.
              </p>
              <div className="mt-5 flex gap-2.5">
                {social.map((s) => {
                  const Icon = s.icon
                  return (
                    <a
                      key={s.label}
                      href="#cta"
                      aria-label={s.label}
                      onClick={(e) => {
                        e.preventDefault()
                        document.querySelector("#cta")?.scrollIntoView({ behavior: "smooth" })
                      }}
                      className="surface-glass shadow-press flex size-10 cursor-pointer items-center justify-center rounded-xl text-silver/70 transition-all duration-300 hover:-translate-y-0.5 hover:text-gold"
                    >
                      <Icon className="size-4" />
                    </a>
                  )
                })}
              </div>
            </div>

            {cols.map((c) => (
              <div key={c.title}>
                <h4 className="font-display text-sm font-bold uppercase tracking-wider text-silver-2">
                  {c.title}
                </h4>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#top"
                        onClick={(e) => {
                          e.preventDefault()
                          window.scrollTo({ top: 0, behavior: "smooth" })
                        }}
                        className="cursor-pointer text-sm text-silver/55 transition-colors duration-300 hover:text-silver-2"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-silver/10 pt-6 text-xs text-silver/45 sm:flex-row">
            <span>© {new Date().getFullYear()} Aura Mail, Inc. Rendered in real depth.</span>
            <span>Built with on-device AI · Privacy-first by design</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
