import { NAV_LINKS } from "@/data"

export function Footer() {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="border-t-4 border-black bg-white">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8">
        {/* Giant wordmark */}
        <div className="border-b border-black py-12 md:py-16">
          <h2 className="font-display font-black uppercase leading-[0.8] tracking-[-0.04em] text-[clamp(4rem,22vw,18rem)]">
            MONO
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 py-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="mono-label text-neutral-500">The Studio</p>
            <p className="mt-4 max-w-sm font-body text-lg leading-relaxed text-neutral-700">
              An AI-native design agency working only in black and white.
              Typography is the interface. The grid is the law.
            </p>
          </div>

          <nav className="md:col-span-4 md:col-start-7">
            <p className="mono-label text-neutral-500">Index</p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => go(e, l.href)}
                    className="mono-label inline-block transition-none hover:bg-black hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="mono-label text-neutral-500">Contact</p>
            <a
              href="mailto:studio@mono.agency"
              className="mt-4 inline-block font-body text-base underline decoration-1 underline-offset-4 transition-none hover:bg-black hover:text-white"
            >
              studio@mono.agency
            </a>
            <div className="mt-4 flex gap-3">
              {["IG", "X", "DR"].map((s) => (
                <a
                  key={s}
                  href="#top"
                  onClick={(e) => go(e, "#top")}
                  className="mono-label border border-black px-3 py-2 transition-none hover:bg-black hover:text-white"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-black py-6 md:flex-row md:items-center">
          <span className="mono-label text-neutral-500">
            © {new Date().getFullYear()} MONO Agency
          </span>
          <span className="mono-label text-neutral-500">
            Pure Black · Pure White · Zero Radius
          </span>
          <button
            type="button"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
            className="mono-label transition-none hover:bg-black hover:text-white"
          >
            ↑ Back to top
          </button>
        </div>
      </div>
    </footer>
  )
}
