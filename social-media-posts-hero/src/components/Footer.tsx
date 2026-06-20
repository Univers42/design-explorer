import { Pencil, Camera, AtSign, Briefcase } from "lucide-react"
import { Squiggle, Heart } from "@/components/Doodles"

const cols = [
  {
    title: "Product",
    links: ["Showcase", "Features", "Templates", "Pricing"],
  },
  {
    title: "Company",
    links: ["About", "The studio blog", "Careers", "Press kit"],
  },
  {
    title: "Help",
    links: ["Getting started", "FAQ", "Contact", "Status"],
  },
]

export function Footer() {
  return (
    <footer className="px-4 pb-10 pt-6 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Squiggle className="mb-8 h-5 w-full text-kraft/50" />
        <div className="wobble-3 ink-border-3 ink-shadow bg-card p-8 sm:p-10">
          <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
            <div>
              <a href="#top" className="flex items-center gap-2">
                <span className="grid size-10 place-items-center rounded-[14px_10px_14px_8px] ink-border bg-primary text-primary-foreground rot-l">
                  <Pencil className="size-5" strokeWidth={2.5} />
                </span>
                <span className="font-hand text-2xl font-bold text-ink">
                  Scribble<span className="text-primary">post</span>
                </span>
              </a>
              <p className="mt-4 max-w-xs font-body text-lg text-ink-soft">
                Hand-drawn social media posts, generated from a single idea.
                Sketch it, schedule it, ship it.
              </p>
              <div className="mt-5 flex gap-3">
                {[Camera, AtSign, Briefcase].map((Icon, i) => (
                  <a
                    key={i}
                    href="#start"
                    aria-label="Social link"
                    className="press wobble ink-border grid size-11 place-items-center bg-paper text-ink hover:bg-secondary"
                  >
                    <Icon className="size-5" />
                  </a>
                ))}
              </div>
            </div>

            {cols.map((c) => (
              <div key={c.title}>
                <h3 className="font-hand text-xl font-bold text-ink">{c.title}</h3>
                <ul className="mt-3 space-y-2">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#top"
                        className="font-body text-lg text-ink-soft transition-colors hover:text-primary hover:marker-underline"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-col items-center justify-between gap-3 border-t-2 border-dashed border-ink/30 pt-6 sm:flex-row">
            <p className="font-body text-base text-ink-soft">
              © {new Date().getFullYear()} Scribblepost. All scribbles reserved.
            </p>
            <p className="flex items-center gap-1.5 font-body text-base text-ink-soft">
              Drawn with <Heart className="size-4 text-primary" /> on actual paper.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
