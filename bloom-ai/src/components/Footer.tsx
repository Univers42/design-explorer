import { Bird, Globe, Camera, ArrowRight } from "lucide-react"
import { Logo } from "./Logo"

const COLS = [
  { title: "Product", links: ["Studio", "Features", "Gallery", "Pricing"] },
  { title: "Company", links: ["About", "Blog", "Careers", "Press"] },
  { title: "Support", links: ["Help center", "Community", "Status", "Contact"] },
]

const SOCIAL = [
  { icon: Bird, label: "Twitter" },
  { icon: Globe, label: "LinkedIn" },
  { icon: Camera, label: "Instagram" },
]

export function Footer() {
  return (
    <footer className="relative px-4 pb-8 pt-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="clay p-8 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr]">
            <div>
              <a href="#top" className="flex items-center gap-2">
                <Logo className="size-9" />
                <span className="font-display text-2xl font-semibold text-[color:var(--color-ink)]">
                  bloom
                </span>
              </a>
              <p className="mt-4 max-w-xs text-[color:var(--color-ink-soft)]">
                The friendly AI studio for plant & floral design. Squish an idea,
                grow living art.
              </p>
              <div className="mt-6 flex gap-3">
                {SOCIAL.map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="#cta"
                    aria-label={label}
                    className="clay-pill clay-press flex size-11 items-center justify-center rounded-2xl text-[color:var(--color-grape)]"
                  >
                    <Icon className="size-5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              {COLS.map((col) => (
                <div key={col.title}>
                  <h4 className="font-display text-sm font-bold uppercase tracking-widest text-[color:var(--color-ink)]">
                    {col.title}
                  </h4>
                  <ul className="mt-4 space-y-2.5">
                    {col.links.map((l) => (
                      <li key={l}>
                        <a
                          href="#top"
                          className="inline-flex items-center gap-1 text-[color:var(--color-ink-soft)] transition-colors hover:text-[color:var(--color-grape)]"
                        >
                          {l}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="clay-well mt-10 flex flex-col items-center justify-between gap-4 rounded-[1.6rem] p-5 sm:flex-row">
            <p className="font-display text-sm font-medium text-[color:var(--color-ink-soft)]">
              Get gentle product updates, monthly.
            </p>
            <a
              href="#cta"
              className="clay-grape clay-press inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-sm font-semibold text-white"
            >
              Subscribe <ArrowRight className="size-4" />
            </a>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-[color:var(--color-ink-mute)]">
          © {new Date().getFullYear()} Bloom Studio. Crafted in puffy pastel clay.
        </p>
      </div>
    </footer>
  )
}
