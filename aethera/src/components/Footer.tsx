const COLS = [
  {
    title: "Studio",
    links: ["Home", "Studio", "About", "Journal", "Reach Us"],
  },
  {
    title: "Work",
    links: ["Brand Worlds", "Digital", "Motion & Film", "Story Systems"],
  },
  {
    title: "Elsewhere",
    links: ["Instagram", "Behance", "LinkedIn", "Read.cv"],
  },
]

const ANCHORS: Record<string, string> = {
  Home: "home",
  Studio: "studio",
  About: "about",
  Journal: "journal",
  "Reach Us": "reach",
}

export function Footer() {
  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="relative overflow-hidden bg-[#0a0807] pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <button
              onClick={() => go("home")}
              className="cursor-pointer font-serif text-4xl tracking-display text-[#f6f4ef]"
            >
              Aethera<sup className="ml-0.5 align-super text-sm">®</sup>
            </button>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#9a9082]">
              A creative studio building digital havens for deep work and pure
              flows — beyond silence, toward the eternal.
            </p>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs uppercase tracking-[0.25em] text-accent">
                {col.title}
              </h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => {
                  const anchor = ANCHORS[l]
                  return (
                    <li key={l}>
                      {anchor ? (
                        <button
                          onClick={() => go(anchor)}
                          className="cursor-pointer text-sm text-[#9a9082] transition-colors hover:text-[#f6f4ef] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          {l}
                        </button>
                      ) : (
                        <a
                          href="#reach"
                          onClick={(e) => {
                            e.preventDefault()
                            go("reach")
                          }}
                          className="text-sm text-[#9a9082] transition-colors hover:text-[#f6f4ef]"
                        >
                          {l}
                        </a>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#6f6f6f] sm:flex-row">
          <p>© {new Date().getFullYear()} Aethera Studio. All rights reserved.</p>
          <p className="font-serif text-sm italic text-[#9a9082]">
            Built for the eternal.
          </p>
        </div>
      </div>
    </footer>
  )
}
