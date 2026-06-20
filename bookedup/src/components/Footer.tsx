import { CalendarCheck } from "lucide-react"

const COLS = [
  {
    title: "Product",
    links: ["Features", "Pricing", "Integrations", "Changelog"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Blog", "Contact"],
  },
  {
    title: "Resources",
    links: ["Help center", "Guides", "API docs", "Status"],
  },
]

export function Footer() {
  return (
    <footer className="px-4 pb-10 pt-10">
      <div className="soft-raised mx-auto max-w-[1180px] rounded-[28px] p-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="accent-raised flex h-9 w-9 items-center justify-center rounded-xl">
                <CalendarCheck className="h-5 w-5 text-white" />
              </span>
              <span className="text-lg font-extrabold tracking-tight text-[#202020]">
                BookedUp
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#5b6473]">
              The soft, smart way to turn every lead into a booked
              consultation — on autopilot.
            </p>
          </div>

          {COLS.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-bold text-[#202020]">{c.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      onClick={(e) => {
                        e.preventDefault()
                        window.scrollTo({ top: 0, behavior: "smooth" })
                      }}
                      className="cursor-pointer text-sm text-[#5b6473] transition-colors duration-200 hover:text-[#202020]"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-dotted border-[#cfd6e2] pt-6 text-sm text-[#8b94a3] sm:flex-row">
          <p>© {new Date().getFullYear()} BookedUp. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#top" className="cursor-pointer transition-colors hover:text-[#202020]">
              Privacy
            </a>
            <a href="#top" className="cursor-pointer transition-colors hover:text-[#202020]">
              Terms
            </a>
            <a href="#top" className="cursor-pointer transition-colors hover:text-[#202020]">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
