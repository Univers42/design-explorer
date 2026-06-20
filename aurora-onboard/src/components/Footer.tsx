import { Circle, Send, Share2, Rss } from "lucide-react"
import { NAV_LINKS } from "@/data"

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-y2k-ink2/50">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#top" className="flex cursor-pointer items-center gap-2">
              <span className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-y2k-cyan to-y2k-pink shadow-[0_0_18px_rgba(255,78,205,0.7)]">
                <Circle className="size-4 fill-white text-white" />
              </span>
              <span className="font-display text-lg font-extrabold tracking-widest text-chrome">
                AURORA
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-y2k-lilac/70">
              The Y2K-bright way to boot up your space. Three glossy phases, zero friction,
              chrome forever.
            </p>
            <div className="mt-5 flex gap-3">
              {[Send, Share2, Rss].map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  aria-label="Social link"
                  className="grid size-9 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/5 text-y2k-lilac transition-colors hover:border-y2k-cyan hover:text-y2k-cyan"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-12">
            <FooterCol
              title="Product"
              links={NAV_LINKS.map((l) => ({ label: l.label, href: l.href }))}
            />
            <FooterCol
              title="Company"
              links={[
                { label: "About", href: "#top" },
                { label: "Careers", href: "#top" },
                { label: "Blog", href: "#top" },
              ]}
            />
            <FooterCol
              title="Legal"
              links={[
                { label: "Privacy", href: "#top" },
                { label: "Terms", href: "#top" },
                { label: "Security", href: "#top" },
              ]}
            />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-y2k-lilac/50 sm:flex-row">
          <p className="font-mono uppercase tracking-wider">
            © {new Date().getFullYear()} Aurora Onboard ✦ all systems go
          </p>
          <p className="font-mono uppercase tracking-wider">built for the future, today</p>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({
  title,
  links,
}: {
  title: string
  links: { label: string; href: string }[]
}) {
  return (
    <div>
      <h4 className="mb-3 font-display text-xs font-bold uppercase tracking-widest text-y2k-cyan">
        {title}
      </h4>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="cursor-pointer text-sm text-y2k-lilac/70 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
