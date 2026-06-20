import { AtSign, Camera, Globe } from "lucide-react"
import { NAV_LINKS } from "@/data"

const SOCIALS = [
  { icon: AtSign, label: "Follow us", href: "#" },
  { icon: Camera, label: "Photos", href: "#" },
  { icon: Globe, label: "Website", href: "#" },
]

export default function Footer() {
  return (
    <footer className="px-5 pb-10 pt-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="clay clay-xl flex flex-col gap-8 p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="clay-blob flex size-10 items-center justify-center bg-gradient-to-br from-clay-violet-soft to-clay-violet font-display text-lg font-black text-white">
                R
              </span>
              <span className="font-display text-xl font-black text-clay-ink">
                Reveal<span className="text-clay-violet">Hero</span>
              </span>
            </div>
            <p className="mt-4 text-sm font-medium leading-relaxed text-clay-muted">
              The tactile recovery band that surfaces the signals beneath the
              surface. Move your light, reveal your story.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="cursor-pointer text-sm font-bold text-clay-muted transition-colors hover:text-clay-violet"
              >
                {l.label}
              </a>
            ))}
            <a href="#faq" className="cursor-pointer text-sm font-bold text-clay-muted transition-colors hover:text-clay-violet">
              FAQ
            </a>
          </nav>

          <div className="flex gap-3">
            {SOCIALS.map((s) => {
              const Icon = s.icon
              return (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="clay-soft flex size-11 cursor-pointer items-center justify-center text-clay-violet"
                >
                  <Icon className="size-5" />
                </a>
              )
            })}
          </div>
        </div>

        <p className="mt-6 text-center text-sm font-semibold text-clay-muted">
          © {new Date().getFullYear()} Reveal Hero. Crafted from soft pixels.
        </p>
      </div>
    </footer>
  )
}
