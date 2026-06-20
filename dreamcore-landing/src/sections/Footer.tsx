import { Sparkles } from "lucide-react"

const cols = [
  { title: "Realms", links: ["Hidden Realms", "Wild Solitudes", "Glassy Tides", "All nine"] },
  { title: "Portal", links: ["The threshold", "Passes", "Realm forge", "Calm mode"] },
  { title: "Dream", links: ["About", "Journal", "Manifesto", "Contact"] },
]

export default function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="relative px-4 pb-10 pt-8">
      <div className="mx-auto max-w-6xl">
        <div className="iri-edge glass-strong relative overflow-hidden rounded-[2.2rem] p-8 sm:p-12">
          <div
            className="anim-morph absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-40 blur-3xl"
            style={{ background: "#dcd2f2" }}
          />
          <div className="relative grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <button
                onClick={() => go("#hero")}
                className="flex cursor-pointer items-center gap-2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10">
                  <Sparkles className="h-4 w-4 text-lilac" />
                </span>
                <span className="font-serif text-2xl text-iri">Dreamcore</span>
              </button>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                A liquid-glass portal into surreal, luminous worlds. Step in.
                Don't worry about waking.
              </p>
            </div>

            {cols.map((c) => (
              <div key={c.title}>
                <h4 className="font-serif text-lg text-foreground">{c.title}</h4>
                <ul className="mt-3 space-y-2">
                  {c.links.map((l) => (
                    <li key={l}>
                      <button
                        onClick={() => go("#realms")}
                        className="cursor-pointer text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                      >
                        {l}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="relative mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/12 pt-6 text-xs text-muted-foreground sm:flex-row">
            <p>© {new Date().getFullYear()} Dreamcore. Step into wonder.</p>
            <p className="flex items-center gap-4">
              <span className="cursor-pointer transition-colors hover:text-foreground">Privacy</span>
              <span className="cursor-pointer transition-colors hover:text-foreground">Terms</span>
              <span className="text-iri">Made of liquid glass</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
