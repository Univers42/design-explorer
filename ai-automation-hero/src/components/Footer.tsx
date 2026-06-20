import { Zap } from "lucide-react"
import { Circle, Triangle, Diamond } from "./Shapes"

const cols = [
  { title: "Product", links: ["Features", "Integrations", "Pricing", "Changelog"] },
  { title: "Company", links: ["About", "Careers", "Blog", "Press"] },
  { title: "Resources", links: ["Docs", "Templates", "Community", "Status"] },
]

export function Footer() {
  return (
    <footer className="border-t-[3px] border-ink bg-yellow px-4 pb-10 pt-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex w-fit items-center gap-2 cursor-pointer">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-pink text-ink mBorder-2">
                <Zap className="h-5 w-5" strokeWidth={2.5} />
              </span>
              <span className="font-display text-xl font-bold text-ink">
                AI Automation <span className="text-purple">Hero</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs font-semibold leading-relaxed text-ink/80">
              Automate, analyze, and accelerate your workflows — so you can focus on
              what really matters.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <Circle size={22} color="#ff5d9e" />
              <Triangle size={22} color="#2ec4b6" />
              <Diamond size={20} color="#4d6cfa" />
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="mb-3 font-display text-sm font-bold uppercase tracking-wide text-ink">
                {c.title}
              </h4>
              <ul className="flex flex-col gap-2">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      className="cursor-pointer font-bold text-ink/80 underline-offset-4 transition-colors hover:text-ink hover:underline"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t-[3px] border-ink pt-6 sm:flex-row">
          <p className="font-mono text-xs font-bold uppercase tracking-wide text-ink">
            © {new Date().getFullYear()} AI Automation Hero
          </p>
          <div className="flex gap-5 font-mono text-xs font-bold uppercase tracking-wide text-ink">
            <a href="#top" className="cursor-pointer hover:underline">Privacy</a>
            <a href="#top" className="cursor-pointer hover:underline">Terms</a>
            <a href="#top" className="cursor-pointer hover:underline">Security</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
