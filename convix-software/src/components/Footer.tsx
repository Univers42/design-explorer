import { Logo } from "./Logo"

const groups = [
  {
    title: "Product",
    links: ["Features", "Pricing", "Changelog", "Roadmap"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Customers", "Press"],
  },
  {
    title: "Resources",
    links: ["Help center", "API docs", "Status", "Security"],
  },
]

export function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }
  return (
    <footer className="bg-[#0b0f1a] text-neutral-300">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-5">
          <div className="col-span-2">
            <div className="flex items-center gap-2">
              <Logo className="h-8 w-8" />
              <span className="text-[16px] font-semibold tracking-tight text-white">
                Convix
              </span>
            </div>
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-neutral-400">
              The all-in-one software powering the future of PR agencies.
              Monitor, pitch, report and plan — in one workspace.
            </p>
            <button
              onClick={() => scrollTo("#early-access")}
              className="mt-6 cursor-pointer rounded-full bg-[#ef4d23] px-5 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#d8421b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4d23]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0f1a]"
            >
              Get early access
            </button>
          </div>

          {groups.map((g) => (
            <div key={g.title}>
              <h4 className="text-[13px] font-semibold uppercase tracking-wider text-neutral-500">
                {g.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {g.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#features"
                      onClick={(e) => {
                        e.preventDefault()
                        scrollTo("#features")
                      }}
                      className="cursor-pointer text-[14px] text-neutral-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4d23]/40 rounded-sm"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-[13px] text-neutral-500">
            © {new Date().getFullYear()} Convix Software. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-[13px] text-neutral-500">
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Privacy
            </a>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Terms
            </a>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
