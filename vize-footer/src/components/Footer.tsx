import { useState, type FormEvent } from "react"
import { ArrowRight, AtSign, MessageCircle, Globe, Check } from "lucide-react"
import { FOOTER_COLUMNS } from "@/data"
import { LogoIcon } from "@/components/LogoIcon"

/* The spec's "massive layered card + background-blended giant text" footer,
   re-skinned to Neumorphism: an outer clay body cradling an inset content well,
   directory columns of soft links, an inset newsletter field, and a debossed
   "vize" word stamped into the surface behind it all. */
export function Footer() {
  const [email, setEmail] = useState("")
  const [ok, setOk] = useState(false)
  const [err, setErr] = useState(false)

  const subscribe = (e: FormEvent) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErr(true)
      setOk(false)
      return
    }
    setErr(false)
    setOk(true)
    setEmail("")
  }

  return (
    <footer className="px-4 pb-10 pt-6 sm:px-6">
      <div className="mx-auto w-full max-w-6xl">
        {/* outer clay body */}
        <div className="neu-lg relative overflow-hidden rounded-[48px] p-3">
          {/* debossed giant brand word, blended into the surface */}
          <span
            aria-hidden
            className="neu-engrave pointer-events-none absolute -bottom-8 right-2 select-none text-[34vw] font-extrabold leading-none tracking-tighter sm:text-[22vw] lg:text-[260px]"
          >
            vize
          </span>

          {/* inner inset content well */}
          <div className="neu-inset relative z-10 rounded-[40px] p-8 md:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
              {/* brand info */}
              <div className="space-y-7 lg:col-span-2">
                <div className="flex items-center gap-2.5">
                  <LogoIcon />
                  <span className="text-[26px] font-extrabold tracking-tight text-ink">
                    vize
                  </span>
                </div>
                <p className="max-w-[320px] text-[16px] font-normal leading-relaxed text-ink-soft">
                  Premium soft-touch tools for designers who feel their work. One
                  calm clay surface, infinite tactile making.
                </p>

                {/* newsletter — inset well + accent send coin */}
                <form onSubmit={subscribe} className="max-w-sm">
                  <label
                    htmlFor="news"
                    className="mb-2.5 block text-[13px] font-semibold text-ink-soft"
                  >
                    Soft notes, monthly. No noise.
                  </label>
                  <div className="neu-inset flex items-center gap-2 rounded-2xl p-1.5">
                    <input
                      id="news"
                      type="email"
                      value={email}
                      aria-invalid={err}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        setErr(false)
                      }}
                      placeholder="you@studio.com"
                      className="min-w-0 flex-1 bg-transparent px-3 text-[14px] text-ink placeholder:text-ink-faint outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe"
                      className="neu-accent flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-white"
                    >
                      {ok ? (
                        <Check className="size-4" />
                      ) : (
                        <ArrowRight className="size-4" />
                      )}
                    </button>
                  </div>
                  {err && (
                    <p className="mt-2 text-[12px] font-medium text-accent">
                      Please enter a valid email.
                    </p>
                  )}
                  {ok && (
                    <p className="mt-2 text-[12px] font-medium text-accent">
                      You're in — welcome to the soft side.
                    </p>
                  )}
                </form>

                {/* social coins */}
                <div className="flex gap-3">
                  {[
                    { Icon: AtSign, label: "Twitter" },
                    { Icon: MessageCircle, label: "Community" },
                    { Icon: Globe, label: "Website" },
                  ].map(({ Icon, label }) => (
                    <a
                      key={label}
                      href="#"
                      aria-label={label}
                      onClick={(e) => e.preventDefault()}
                      className="neu-press flex size-11 cursor-pointer items-center justify-center rounded-2xl text-ink-soft hover:text-accent"
                    >
                      <Icon className="size-4" />
                    </a>
                  ))}
                </div>
              </div>

              {/* directory columns */}
              {FOOTER_COLUMNS.map((col) => (
                <nav key={col.heading} className="space-y-4">
                  <h4 className="text-[13px] font-bold uppercase tracking-wider text-ink-faint">
                    {col.heading}
                  </h4>
                  <ul className="space-y-3">
                    {col.links.map((link) => (
                      <li key={link}>
                        <a
                          href="#"
                          onClick={(e) => e.preventDefault()}
                          className="cursor-pointer text-[15px] text-ink-soft transition-colors hover:text-accent"
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>

            {/* bottom bar */}
            <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-clay-edge/60 pt-7 sm:flex-row">
              <p className="text-[13px] text-ink-faint">
                © {new Date().getFullYear()} Vize. Made on a soft surface.
              </p>
              <div className="flex gap-6">
                {["Privacy", "Terms", "Cookies"].map((t) => (
                  <a
                    key={t}
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="cursor-pointer text-[13px] text-ink-faint transition-colors hover:text-accent"
                  >
                    {t}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
