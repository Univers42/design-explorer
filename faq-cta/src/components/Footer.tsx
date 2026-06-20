import { Send } from "lucide-react"
import { footerLinks } from "@/data"

export function Footer() {
  const go = (e: React.MouseEvent) => {
    e.preventDefault()
    document.querySelector("#cta")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="border-t border-border bg-white px-5 pb-10 pt-16">
      <div className="mx-auto max-w-[1100px]">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: "smooth" })
              }}
              className="flex items-center gap-2 text-[1.05rem] font-bold tracking-tighter-custom"
            >
              <span className="grid size-7 place-items-center rounded-lg bg-neutral-900 text-white">
                <Send className="size-3.5" />
              </span>
              Wirefare
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-neutral-500">
              Borderless money transfer at the real exchange rate. Fast,
              transparent and safeguarded with regulated partners.
            </p>
          </div>

          {Object.entries(footerLinks).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="text-sm font-semibold text-neutral-900">
                {heading}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#cta"
                      onClick={go}
                      className="cursor-pointer text-sm text-neutral-500 transition-colors hover:text-neutral-900"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-neutral-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Wirefare, Inc. All rights reserved.</p>
          <p className="text-xs">
            Wirefare is a financial technology company, not a bank.
          </p>
        </div>
      </div>
    </footer>
  )
}
