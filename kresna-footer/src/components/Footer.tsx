import { useRef, useState } from "react"
import { motion } from "motion/react"
import { ArrowUpRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Discord, XTwitter, LinkedIn, GitHub } from "@/components/BrandIcons"

const socials = [
  { Icon: Discord, label: "Discord", href: "#" },
  { Icon: XTwitter, label: "X", href: "#" },
  { Icon: LinkedIn, label: "LinkedIn", href: "#" },
  { Icon: GitHub, label: "GitHub", href: "#" },
]

const columns = [
  {
    title: "Navigation",
    links: [
      { label: "Features", href: "#features" },
      { label: "Workflow", href: "#workflow" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#top" },
      { label: "Careers", href: "#top" },
      { label: "Blog", href: "#top" },
      { label: "Contact", href: "#contact" },
    ],
  },
]

const go = (href: string) => {
  if (href.startsWith("#")) {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }
}

export function Footer() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  const [email, setEmail] = useState("")
  const [subbed, setSubbed] = useState(false)
  const [err, setErr] = useState("")

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErr("Enter a valid email")
      return
    }
    setErr("")
    setSubbed(true)
  }

  return (
    <footer className="px-3 pb-6 pt-4 sm:px-5">
      <div className="mx-auto max-w-6xl">
        {/* main footer panel */}
        <div className="nb-border-thick bg-paper-2 shadow-[10px_10px_0_0_#0e1014]">
          {/* top: two cards */}
          <div className="grid gap-5 p-5 sm:p-7 lg:grid-cols-[360px_1fr] lg:items-stretch">
            {/* LEFT — video card (Neubrutalist frame) */}
            <div className="relative min-h-[340px] overflow-hidden border-[3px] border-ink bg-pop-blue shadow-[6px_6px_0_0_#0e1014]">
              {/* animated gradient fallback (covered once video fires 'playing') */}
              <div
                aria-hidden="true"
                className="absolute inset-0 z-0"
                style={{
                  background:
                    "linear-gradient(135deg,#2563ff 0%,#1448be 45%,#0e1014 100%)",
                  backgroundSize: "200% 200%",
                  animation: "nb-grad 8s ease infinite",
                  opacity: playing ? 0 : 1,
                  transition: "opacity 0.4s ease",
                }}
              />
              <style>{`@keyframes nb-grad{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}`}</style>

              <video
                ref={videoRef}
                className="absolute inset-0 z-0 h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
                style={{ opacity: playing ? 1 : 0, transition: "opacity 0.4s ease" }}
                onPlaying={() => setPlaying(true)}
              >
                <source src="/footer.mp4" type="video/mp4" />
              </video>

              {/* content over video */}
              <div className="relative z-10 flex h-full min-h-[340px] flex-col justify-between p-6">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-9 place-items-center border-[2.5px] border-white/90 bg-white/15 text-base font-700 text-white">
                    K
                  </span>
                  <span className="text-2xl font-700 tracking-tight text-white">Kresna</span>
                </div>

                <div className="mt-auto">
                  <p className="text-xl font-500 leading-snug text-white">
                    Smarter sales automation,
                    <br />
                    <span className="text-white/65">powered by AI.</span>
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-between gap-3">
                  <span className="hand text-lg font-600 text-white/90">Stay in touch!</span>
                  <div className="flex gap-2">
                    {socials.map(({ Icon, label, href }) => (
                      <a
                        key={label}
                        href={href}
                        aria-label={label}
                        className="grid size-9 place-items-center border-[2.5px] border-white bg-ink text-white transition-transform hover:-translate-y-1 hover:bg-black"
                      >
                        <Icon className="size-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT — light card with floating lucky badge + newsletter */}
            <div className="relative flex flex-col justify-between border-[3px] border-ink bg-cloud p-7 shadow-[6px_6px_0_0_#0e1014] sm:p-9">
              {/* Floating "Feeling lucky?" sticker (kept from spec, brutalized) */}
              <div className="absolute -top-9 right-8 z-20 flex flex-col items-start gap-1.5">
                <div className="nb-float grid size-20 place-items-center border-[3px] border-ink bg-pop-yellow shadow-[6px_6px_0_0_#0e1014]">
                  <span className="text-4xl font-700 tracking-tighter">K</span>
                </div>
                <span className="hand -mt-1 ml-1 rotate-[-4deg] text-lg font-700 text-ink">
                  Feeling lucky?
                </span>
              </div>

              <div className="pt-6">
                <h3 className="max-w-sm text-3xl font-700 leading-tight">
                  Get the outbound playbook in your inbox.
                </h3>
                <p className="mt-2 max-w-sm text-sm font-500 text-ink/70">
                  Tactics, teardowns and templates. One email a week. No fluff.
                </p>

                {!subbed ? (
                  <form onSubmit={subscribe} noValidate className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <div className="flex-1">
                      <label htmlFor="nl-email" className="sr-only">
                        Email address
                      </label>
                      <input
                        id="nl-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value)
                          if (err) setErr("")
                        }}
                        placeholder="you@company.com"
                        aria-invalid={!!err}
                        className="w-full border-[3px] border-ink bg-white px-4 py-3 text-base font-600 placeholder:text-ink/40 focus:-translate-x-0.5 focus:-translate-y-0.5 focus:shadow-[4px_4px_0_0_#0e1014] focus:outline-none"
                      />
                      {err && (
                        <p className="mt-1.5 inline-block border-2 border-ink bg-pop-red px-2 py-0.5 text-xs font-700 text-white">
                          {err}
                        </p>
                      )}
                    </div>
                    <Button type="submit" variant="blue">
                      Subscribe
                      <ArrowUpRight className="size-5" strokeWidth={3} />
                    </Button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-5 inline-flex items-center gap-2 border-[3px] border-ink bg-pop-lime px-4 py-3 text-base font-700 shadow-[4px_4px_0_0_#0e1014]"
                  >
                    <Sparkles className="size-5" strokeWidth={3} />
                    You're in. Check your inbox!
                  </motion.div>
                )}
              </div>

              {/* link columns */}
              <div className="mt-8 grid grid-cols-2 gap-6 border-t-[3px] border-ink pt-6">
                {columns.map((col) => (
                  <div key={col.title}>
                    <h4 className="hand text-xl font-700 text-pop-blue">{col.title}</h4>
                    <ul className="mt-2 space-y-1.5">
                      {col.links.map((l) => (
                        <li key={l.label}>
                          <a
                            href={l.href}
                            onClick={(e) => {
                              if (l.href.startsWith("#")) {
                                e.preventDefault()
                                go(l.href)
                              }
                            }}
                            className="inline-block text-sm font-600 text-ink/80 transition-colors hover:text-ink hover:underline hover:decoration-pop-yellow hover:decoration-[3px] hover:underline-offset-4"
                          >
                            {l.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* giant watermark wordmark */}
          <div className="overflow-hidden border-t-[3px] border-ink bg-ink px-5 py-4">
            <div
              className="select-none text-center font-700 leading-none tracking-tighter text-pop-yellow"
              style={{ fontSize: "clamp(3rem, 16vw, 13rem)" }}
              aria-hidden="true"
            >
              KRESNA
            </div>
          </div>

          {/* legal bar */}
          <div className="flex flex-col items-center justify-between gap-3 px-6 py-4 sm:flex-row">
            <span className="mono text-xs font-700 text-ink/70">
              © {new Date().getFullYear()} Kresna Inc. Built loud.
            </span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              {["Privacy", "Terms", "Security", "Status"].map((l) => (
                <a
                  key={l}
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault()
                    go("#top")
                  }}
                  className="text-xs font-700 text-ink/70 transition-colors hover:text-ink"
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
