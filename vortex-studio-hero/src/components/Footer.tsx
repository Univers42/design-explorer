import { Box } from "lucide-react"

const COLS = [
  { title: "Studio", links: ["Work", "Capabilities", "Process", "Pricing"] },
  { title: "Connect", links: ["Start a chat", "Email", "Twitter / X", "Dribbble"] },
  { title: "Legal", links: ["Privacy", "Terms", "Cookies"] },
]

export function Footer() {
  return (
    <footer className="relative border-t border-silver/12 px-4 pb-10 pt-16">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <a href="#top" className="flex items-center gap-2.5 cursor-pointer">
            <span className="surface-extruded ring-emboss flex size-9 items-center justify-center rounded-xl">
              <Box className="size-5 text-gold" strokeWidth={1.6} />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight text-silver-bright">
              Vortex<span className="text-gold-leaf"> Studio</span>
            </span>
          </a>
          <p className="mt-4 max-w-xs text-sm text-fog">
            The creative studio of Viktor Oddy. Hyperreal, depth-led product design — directed, rendered and engineered.
          </p>
        </div>

        {COLS.map((c) => (
          <div key={c.title}>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">{c.title}</p>
            <ul className="mt-4 space-y-2.5">
              {c.links.map((l) => (
                <li key={l}>
                  <a href="#contact" className="text-sm text-fog transition-colors duration-300 hover:text-silver-bright cursor-pointer">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-silver/12 pt-6 text-xs text-fog sm:flex-row">
        <p>© {new Date().getFullYear()} Vortex Studio. Built in depth.</p>
        <p className="font-mono">Projects start at $5,000 / month</p>
      </div>
    </footer>
  )
}
