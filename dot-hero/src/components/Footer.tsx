import { navLinks } from "@/data"

function go(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" })
}

export function Footer() {
  return (
    <footer className="bg-[#F3F4ED] pt-16 pb-10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="feat-card flex flex-col items-center gap-8 p-10 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="font-instrument cursor-pointer text-[40px] leading-none tracking-tight text-[#1a1a1a]"
            >
              dot.
            </button>
            <p className="mt-2 max-w-xs font-sans text-[14px] text-[#1a1a1a]/55">
              One message a day. A quiet rhythm in the digital noise.
            </p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {navLinks.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="cursor-pointer font-sans text-[14px] text-[#1a1a1a]/70 transition-opacity hover:opacity-60"
              >
                {l.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-center font-sans text-[13px] text-[#1a1a1a]/45 sm:flex-row sm:text-left">
          <span>© {new Date().getFullYear()} dot. — made quietly.</span>
          <span className="flex items-center gap-4">
            <a href="#access" onClick={(e) => { e.preventDefault(); go("#access") }} className="cursor-pointer transition-opacity hover:opacity-60">Privacy</a>
            <a href="#access" onClick={(e) => { e.preventDefault(); go("#access") }} className="cursor-pointer transition-opacity hover:opacity-60">Terms</a>
            <a href="#features" onClick={(e) => { e.preventDefault(); go("#features") }} className="cursor-pointer transition-opacity hover:opacity-60">Manifesto</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
