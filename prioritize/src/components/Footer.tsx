import { BrandMark } from "./Brand"
import { Globe, AtSign, Send } from "lucide-react"

const COLUMNS = [
  {
    title: "Product",
    links: ["Features", "Solutions", "Pricing", "Changelog", "Roadmap"],
  },
  {
    title: "Company",
    links: ["About", "Blog", "Careers", "Press", "Contact"],
  },
  {
    title: "Resources",
    links: ["Docs", "Guides", "Templates", "Community", "Status"],
  },
]

export function Footer() {
  return (
    <footer className="bg-[#FDFDFD] border-t border-black/[0.06]">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5 cursor-pointer">
              <BrandMark className="w-7 h-7" />
              <span className="text-xl font-semibold tracking-tight text-[#141414]">
                Prioritize
              </span>
            </a>
            <p className="mt-4 max-w-xs text-[15px] text-gray-500">
              The flat, fast workspace for capturing ideas and shipping the work
              that matters.
            </p>
            <div className="mt-6 flex gap-2">
              {[Globe, AtSign, Send].map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  aria-label="Social link"
                  className="grid place-items-center w-10 h-10 rounded-xl bg-white border border-black/[0.08] text-gray-500 hover:text-[#2563EB] hover:border-[#2563EB] flat-trans cursor-pointer"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-[#141414]">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      className="text-[15px] text-gray-500 hover:text-black flat-trans cursor-pointer"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-7 border-t border-black/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Prioritize, Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#top" className="text-sm text-gray-400 hover:text-black flat-trans cursor-pointer">
              Privacy
            </a>
            <a href="#top" className="text-sm text-gray-400 hover:text-black flat-trans cursor-pointer">
              Terms
            </a>
            <a href="#top" className="text-sm text-gray-400 hover:text-black flat-trans cursor-pointer">
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
