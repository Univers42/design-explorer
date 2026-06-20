import { CheckCircle2, AtSign, Globe, Send } from "lucide-react"
import { navLinks } from "@/data"

const groups = [
  { title: "Product", links: ["Features", "Workflow", "Pricing", "Changelog"] },
  { title: "Company", links: ["About", "Careers", "Blog", "Contact"] },
  { title: "Resources", links: ["Help center", "Guides", "API docs", "Status"] },
]

const socials = [AtSign, Globe, Send]

export function Footer() {
  const go = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <footer className="px-4 pb-10 pt-8">
      <div className="mx-auto max-w-6xl">
        <div className="nm-raised rounded-[32px] p-8 sm:p-10">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <button
                onClick={() => go("#home")}
                className="flex cursor-pointer items-center gap-2.5"
              >
                <span className="nm-disc grid size-9 place-items-center rounded-[14px]">
                  <CheckCircle2 className="size-5 text-accent" strokeWidth={2.4} />
                </span>
                <span className="text-[19px] font-extrabold tracking-tight text-ink">
                  Taskly
                </span>
              </button>
              <p className="mt-4 max-w-xs text-[14px] font-medium leading-relaxed text-ink-soft">
                The calm, tactile task manager. Work smarter, achieve faster — on
                one soft surface.
              </p>
              <div className="mt-5 flex gap-2.5">
                {socials.map((Icon, i) => (
                  <a
                    key={i}
                    href="#home"
                    onClick={(e) => {
                      e.preventDefault()
                      go("#home")
                    }}
                    aria-label="Social link"
                    className="nm-press grid size-10 cursor-pointer place-items-center rounded-[14px] text-ink-soft transition-colors hover:text-accent"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                ))}
              </div>
            </div>

            {groups.map((g) => (
              <div key={g.title}>
                <h4 className="text-[13px] font-extrabold uppercase tracking-wider text-ink">
                  {g.title}
                </h4>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {g.links.map((l) => {
                    const match = navLinks.find(
                      (n) => n.label.toLowerCase() === l.toLowerCase()
                    )
                    const href = match?.href ?? "#home"
                    return (
                      <li key={l}>
                        <button
                          onClick={() => go(href)}
                          className="cursor-pointer text-[14px] font-medium text-ink-soft transition-colors hover:text-accent"
                        >
                          {l}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#cdd6e1]/60 pt-6 sm:flex-row">
            <p className="text-[13px] font-medium text-ink-faint">
              © {new Date().getFullYear()} Taskly. Crafted softly.
            </p>
            <div className="flex gap-5">
              <button
                onClick={() => go("#home")}
                className="cursor-pointer text-[13px] font-medium text-ink-faint transition-colors hover:text-ink"
              >
                Privacy
              </button>
              <button
                onClick={() => go("#home")}
                className="cursor-pointer text-[13px] font-medium text-ink-faint transition-colors hover:text-ink"
              >
                Terms
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
