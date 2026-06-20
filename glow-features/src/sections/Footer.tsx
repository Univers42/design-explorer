import { Sparkles, AtSign, MessageCircle, Mail } from "lucide-react"
import { navLinks } from "@/data"

export function Footer() {
  return (
    <footer className="relative border-t border-border px-5 py-14">
      <div className="grain pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-8 text-center md:flex-row md:items-start md:justify-between md:text-left">
        <div className="max-w-xs">
          <a
            href="#prologue"
            className="inline-flex cursor-pointer items-center gap-2 text-foreground"
          >
            <Sparkles size={18} className="text-primary" />
            <span className="font-story text-lg font-semibold tracking-tight">
              Glow Features
            </span>
          </a>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            A workspace, told in light. Three chapters — Hardware, Studio,
            Motion — and the glow that ties them together.
          </p>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-chapter cursor-pointer text-[10px] text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {[
            { icon: AtSign, label: "Handle" },
            { icon: MessageCircle, label: "Chat" },
            { icon: Mail, label: "Email" },
          ].map(({ icon: Icon, label }) => (
            <a
              key={label}
              href="#epilogue"
              aria-label={label}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-white/25 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>

      <div className="relative mx-auto mt-10 max-w-6xl border-t border-border pt-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Glow Features. Every great setup tells a
        story.
      </div>
    </footer>
  )
}
