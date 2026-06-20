import { AudioLines } from "lucide-react"

const groups = [
  {
    title: "Product",
    links: ["Voice mode", "Multimodal", "Speaker copilot", "Templates"],
  },
  {
    title: "Company",
    links: ["About", "Accessibility", "Careers", "Press"],
  },
  {
    title: "Resources",
    links: ["Docs", "Voice commands", "Status", "Privacy"],
  },
]

export function Footer() {
  return (
    <footer className="px-4 pb-10 pt-8">
      <div className="ambient-card mx-auto max-w-6xl rounded-[2rem] p-8 md:p-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a
              href="#top"
              className="flex items-center gap-2.5 text-lg font-semibold tracking-tightest font-display"
            >
              <span className="grid size-9 place-items-center rounded-full bg-primary text-white">
                <AudioLines className="size-4.5" />
              </span>
              Pro AI Deck
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              The voice-first, multimodal presentation studio. Speak your story —
              we'll make it look like you spent a week on it.
            </p>
          </div>

          {groups.map((g) => (
            <div key={g.title}>
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                {g.title}
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {g.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      className="text-sm text-foreground/80 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Pro AI Deck. Built to be heard.</p>
          <p className="flex items-center gap-2">
            <span className="speaking-dot inline-block size-2 rounded-full bg-speaking" />
            All voice systems operational
          </p>
        </div>
      </div>
    </footer>
  )
}
