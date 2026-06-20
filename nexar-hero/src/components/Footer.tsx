import { NAV_LINKS } from "@/data"

function NexarMark() {
  return (
    <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/90 shadow-inner">
      <span className="grid grid-cols-2 gap-[3px]">
        {["#7c7cff", "#36e0d2", "#ff7ac2", "#c08bff"].map((c) => (
          <span key={c} className="block h-[5px] w-[5px] rounded-[2px]" style={{ background: c }} />
        ))}
      </span>
    </span>
  )
}

export function Footer() {
  return (
    <footer className="px-4 pb-8 pt-10 sm:px-6">
      <div className="glass-strong mx-auto max-w-6xl rounded-[2rem] p-8 sm:p-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5">
              <NexarMark />
              <span className="font-serif-display text-2xl text-white">nexar</span>
            </div>
            <p className="mt-3 text-sm text-white/65">
              Work, in clear focus. The glass-clear workspace for crews who ship.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-3">
            {NAV_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() =>
                  document.querySelector(l.href)?.scrollIntoView({ behavior: "smooth" })
                }
                className="cursor-pointer text-sm text-white/70 transition-colors hover:text-white"
              >
                {l.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/12 pt-6 text-xs text-white/55 sm:flex-row">
          <p>© {new Date().getFullYear()} Nexar Labs. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#top" onClick={(e) => { e.preventDefault(); document.querySelector("#top")?.scrollIntoView({ behavior: "smooth" }) }} className="cursor-pointer transition-colors hover:text-white">
              Privacy
            </a>
            <a href="#top" onClick={(e) => { e.preventDefault(); document.querySelector("#top")?.scrollIntoView({ behavior: "smooth" }) }} className="cursor-pointer transition-colors hover:text-white">
              Terms
            </a>
            <a href="#top" onClick={(e) => { e.preventDefault(); document.querySelector("#top")?.scrollIntoView({ behavior: "smooth" }) }} className="cursor-pointer transition-colors hover:text-white">
              Status
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
