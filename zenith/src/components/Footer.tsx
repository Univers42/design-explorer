import { useState, type FormEvent } from "react"
import { ArrowUpRight, ArrowRight } from "lucide-react"
import { FOOTER_COLUMNS } from "@/data"
import { Reveal } from "./Reveal"

export function Footer() {
  const [email, setEmail] = useState("")
  const [ok, setOk] = useState(false)
  const [err, setErr] = useState("")

  const subscribe = (e: FormEvent) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErr("Enter a valid email.")
      return
    }
    setErr("")
    setOk(true)
    setEmail("")
  }

  return (
    <footer className="bg-white text-black">
      {/* Oversized wordmark band — the footer is the showpiece */}
      <div className="inverted border-t-4 border-black">
        <div className="mx-auto max-w-7xl px-5 pt-20 md:px-8 md:pt-24">
          <Reveal>
            <p className="label text-white/50">[ The operating layer ]</p>
            <h2 className="mt-6 font-display text-[22vw] font-black leading-[0.78] tracking-[-0.05em] md:text-[16rem]">
              ZENITH
            </h2>
          </Reveal>

          {/* grid: brand + newsletter + link columns */}
          <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-12 border-t border-white pt-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            {/* newsletter */}
            <div className="col-span-2 md:col-span-1">
              <p className="label text-white/60">Subscribe</p>
              <p className="mt-4 max-w-xs font-body text-base text-white/70">
                One quiet letter a month. Product notes, no marketing.
              </p>

              {ok ? (
                <p className="mt-6 inline-flex items-center gap-2 border border-white px-4 py-3 font-mono text-xs uppercase tracking-widest">
                  ✓ You are on the list
                </p>
              ) : (
                <form onSubmit={subscribe} className="mt-6 max-w-sm">
                  <div className="flex items-stretch border-2 border-white">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@studio.com"
                      aria-label="Email address"
                      className="w-full bg-transparent px-4 py-3 font-body text-sm text-white placeholder:text-white/40 outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe"
                      className="flex items-center justify-center border-l-2 border-white bg-white px-4 text-black cursor-pointer transition-none hover:bg-black hover:text-white"
                    >
                      <ArrowRight className="size-4" />
                    </button>
                  </div>
                  {err && (
                    <p className="mt-2 font-mono text-xs text-white/60">✕ {err}</p>
                  )}
                </form>
              )}
            </div>

            {/* link columns */}
            {FOOTER_COLUMNS.map((col) => (
              <nav key={col.heading} className="flex flex-col gap-4">
                <p className="label text-white/50">{col.heading}</p>
                <ul className="flex flex-col gap-3">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#top"
                        onClick={(e) => {
                          e.preventDefault()
                          window.scrollTo({ top: 0, behavior: "smooth" })
                        }}
                        className="group inline-flex items-center gap-1 font-body text-base text-white/75 cursor-pointer hover:text-white"
                      >
                        {l}
                        <ArrowUpRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* legal bar */}
          <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white py-8 sm:flex-row sm:items-center">
            <p className="font-mono text-xs text-white/50">
              © MMXXVI ZENITH SYSTEMS — Built in black & white.
            </p>
            <div className="flex gap-6">
              {["Privacy", "Terms", "Status"].map((l) => (
                <a
                  key={l}
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault()
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }}
                  className="font-mono text-xs uppercase tracking-widest text-white/60 cursor-pointer hover:text-white"
                >
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
