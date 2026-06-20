import { useState } from "react"
import { motion } from "motion/react"
import { ArrowRight, Star, Check } from "lucide-react"

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.13, delayChildren: 0.15 },
  },
}
const item = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] as const },
  },
}

export function Hero() {
  const [email, setEmail] = useState("")
  const [sent, setSent] = useState(false)
  const [err, setErr] = useState("")
  const [videoReady, setVideoReady] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    if (!ok) {
      setErr("Enter a valid work email")
      return
    }
    setErr("")
    setSent(true)
  }

  return (
    <section id="top" className="relative min-h-screen overflow-hidden">
      {/* Background video (vertically flipped) with animated gradient fallback */}
      <div className="absolute inset-0 -z-10">
        <div
          className={
            "absolute inset-0 transition-opacity duration-700 " +
            (videoReady ? "opacity-0" : "opacity-100")
          }
          style={{
            background:
              "linear-gradient(120deg,#eef2ff 0%,#f6f7fb 40%,#fbfbe8 100%)",
          }}
        />
        <video
          className="hero-video"
          src="/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          onPlaying={() => setVideoReady(true)}
        />
        {/* White gradient overlay — blends video into the page */}
        <div className="hero-fade absolute inset-0" />
        <div className="grain absolute inset-0 opacity-60" />
      </div>

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-8 pt-[clamp(140px,22vw,290px)] pb-28"
        >
          {/* Kicker */}
          <motion.div variants={item} className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-pill border border-line bg-paper-2/80 px-3.5 py-1.5 backdrop-blur">
              <span className="size-1.5 animate-pulse rounded-full bg-accent ring-2 ring-accent/30" />
              <span className="label-kicker text-ink-soft">
                HR · for remote teams
              </span>
            </span>
          </motion.div>

          {/* Oversized headline */}
          <motion.h1 variants={item} className="type-mega max-w-[14ch]">
            Simple{" "}
            <span className="serif-italic" style={{ fontSize: "1.25em" }}>
              management
            </span>
            <br />
            for your remote team
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={item}
            className="max-w-[554px] text-[1.125rem] leading-relaxed text-ink-soft/80"
          >
            Onboard, pay, and manage people across the globe from one calm,
            uncluttered place. Peoplekit handles compliance, payroll and time
            off — so you can handle the people.
          </motion.p>

          {/* Email navbar + CTA */}
          <motion.div variants={item} className="max-w-[560px]">
            {sent ? (
              <div className="flex items-center gap-3 rounded-pill border border-accent/50 bg-accent/15 px-6 py-4">
                <span className="grid size-7 place-items-center rounded-full bg-ink text-paper">
                  <Check className="size-4" />
                </span>
                <p className="text-[0.98rem] font-medium text-ink">
                  You're on the list — check{" "}
                  <span className="font-mono">{email}</span> to finish.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div
                  className="flex flex-col gap-2 rounded-pill border border-line bg-[#fcfcfc] p-2 sm:flex-row sm:items-center"
                  style={{ boxShadow: "var(--shadow-soft)" }}
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (err) setErr("")
                    }}
                    placeholder="name@company.com"
                    aria-label="Work email"
                    aria-invalid={!!err}
                    className="min-w-0 flex-1 rounded-pill bg-transparent px-5 py-3 text-[1rem] text-ink outline-none placeholder:text-ink-soft/45"
                  />
                  <button
                    type="submit"
                    className="btn-gloss group inline-flex cursor-pointer items-center justify-center gap-2 rounded-pill px-6 py-3.5 text-[0.95rem] font-medium transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    Create free account
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
                {err ? (
                  <p className="mt-2 pl-5 text-sm font-medium text-red-600">
                    {err}
                  </p>
                ) : (
                  <p className="mt-2 pl-5 text-sm text-ink-soft/55">
                    No credit card. Free forever for up to 5 people.
                  </p>
                )}
              </form>
            )}

            {/* Social proof */}
            <div className="mt-6 flex items-center gap-4">
              <div className="flex -space-x-2.5">
                {["#0a0a0a", "#373a46", "#6b7280", "#d7ff3e"].map((c, i) => (
                  <span
                    key={i}
                    className="grid size-9 place-items-center rounded-full border-2 border-paper text-[0.7rem] font-bold"
                    style={{
                      background: c,
                      color: c === "#d7ff3e" ? "#1a2400" : "#fff",
                    }}
                  >
                    {["A", "M", "K", "+"][i]}
                  </span>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5 text-ink">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-0.5 text-sm font-medium text-ink-soft">
                  <span className="font-semibold text-ink">1,020+</span> reviews
                  from happy teams
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
