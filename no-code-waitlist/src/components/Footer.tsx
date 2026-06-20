import { Boxes, MessageCircle, Music, Send } from "lucide-react"

const cols = [
  { title: "Product", links: ["Features", "Pricing", "Templates", "Changelog"] },
  { title: "Company", links: ["About", "Careers", "Blog", "Press kit"] },
  { title: "Resources", links: ["Docs", "Community", "Support", "Status"] },
]

export function Footer() {
  return (
    <footer className="relative mt-10 border-t border-white/12 px-4 py-14">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-b from-white via-[#ff8ad0] to-[#ff2e9a] shadow-[inset_0_2px_2px_rgba(255,255,255,0.9)]">
              <Boxes className="h-5 w-5 text-[#3a0030]" strokeWidth={2.5} />
            </span>
            <span
              className="text-lg font-extrabold tracking-wider chrome-text"
              style={{ fontFamily: "var(--font-display)" }}
            >
              NOVA<span className="text-[#ff69b4]">*</span>BLOX
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-white/60">
            The chrome-plated no-code builder for the 2000s reborn. Drag, drop,
            ship — pure vibes.
          </p>
          <div className="mt-5 flex gap-3">
            {[MessageCircle, Send, Music].map((Icon, i) => (
              <a
                key={i}
                href="#waitlist"
                aria-label="Social link"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector("#waitlist")?.scrollIntoView({ behavior: "smooth" })
                }}
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-white/25 bg-white/5 text-white/80 transition-colors hover:border-[#00ffff]/60 hover:text-[#00ffff]"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {cols.map((c) => (
          <div key={c.title}>
            <h4
              className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#c77dff]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {c.title}
            </h4>
            <ul className="space-y-2.5">
              {c.links.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="cursor-pointer text-sm text-white/65 transition-colors hover:text-white"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row">
        <p>© {new Date().getFullYear()} NOVA*BLOX. Best viewed at 1024×768 ✦</p>
        <p style={{ fontFamily: "var(--font-pixel)" }} className="text-base text-white/55">
          made with chrome &amp; sparkle
        </p>
      </div>
    </footer>
  )
}
