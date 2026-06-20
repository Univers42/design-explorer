import { AtSign, Globe, Share2 } from "lucide-react"
import { Logo } from "./Logo"

const cols = [
  { title: "Product", links: ["Solutions", "Showcase", "Pricing", "Changelog"] },
  { title: "Company", links: ["Our Team", "News", "Careers", "Contact"] },
  { title: "Resources", links: ["Docs", "Guides", "Status", "Support"] },
]

const socials = [
  { icon: AtSign, label: "Email us" },
  { icon: Globe, label: "Website" },
  { icon: Share2, label: "Share" },
]

export function Footer() {
  return (
    <footer id="team" className="scroll-mt-24 px-5 pt-10 pb-12 sm:px-10">
      <div className="mx-auto max-w-[1100px]">
        <div className="neu-raised rounded-[2rem] p-8 sm:p-12">
          <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
            <div>
              <Logo />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
                Soft landings for every dead end. Nexto turns broken links into gentle, guided
                experiences.
              </p>
              <div className="mt-6 flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href="#top"
                    aria-label={s.label}
                    className="neu-raised-sm neu-press grid h-10 w-10 cursor-pointer place-items-center rounded-full text-ink-soft transition hover:text-violet-deep"
                  >
                    <s.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {cols.map((c) => (
              <div key={c.title}>
                <h4 className="mb-4 text-[13px] font-bold tracking-wide text-ink uppercase">
                  {c.title}
                </h4>
                <ul className="space-y-3">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#top"
                        className="text-sm text-ink-soft transition hover:text-violet-deep"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            className="my-8 h-px w-full"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(91,100,115,0.22) 2px, transparent 2px)",
              backgroundSize: "7px 1px",
            }}
          />

          <div className="flex flex-col items-center justify-between gap-3 text-xs text-ink-mute sm:flex-row">
            <p>© {new Date().getFullYear()} nexto. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#top" className="transition hover:text-violet-deep">
                Privacy
              </a>
              <a href="#top" className="transition hover:text-violet-deep">
                Terms
              </a>
              <a href="#top" className="transition hover:text-violet-deep">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
