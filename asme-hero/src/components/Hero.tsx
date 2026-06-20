import { useState } from "react"
import { motion } from "motion/react"
import { ArrowRight, Check, AtSign, Send, Rss } from "lucide-react"
import { AuroraVideoBg } from "@/components/AuroraVideoBg"

const VIDEO_SRC = "/hero.mp4"

const social = [
  { label: "Email", icon: AtSign, href: "#subscribe" },
  { label: "Newsletter", icon: Send, href: "#subscribe" },
  { label: "RSS feed", icon: Rss, href: "#" },
]

export function Hero() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle")

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    setStatus(ok ? "success" : "error")
  }

  return (
    <section
      id="top"
      className="relative flex min-h-dvh w-full flex-col overflow-hidden bg-black"
    >
      <AuroraVideoBg src={VIDEO_SRC} />
      {/* Legibility scrim that keeps the aurora luminous */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#05010f] via-[#05010f]/35 to-[#05010f]/55" />

      <div className="relative z-10 flex flex-1 -translate-y-[8%] flex-col items-center justify-center px-6 py-28 text-center md:-translate-y-[12%]">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="liquid-glass mb-7 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-wide text-white/85"
        >
          <span className="size-1.5 rounded-full bg-aurora-cyan shadow-[0_0_10px] shadow-aurora-cyan" />
          Aurora discovery, now in open beta
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mb-8 max-w-4xl text-5xl leading-[1.02] tracking-tight md:whitespace-nowrap md:text-6xl lg:text-7xl"
        >
          <span className="text-white">Built for the </span>
          <span className="text-aurora italic">curious</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.22 }}
          className="w-full max-w-xl space-y-4"
          id="subscribe"
        >
          <form onSubmit={onSubmit} noValidate>
            <div className="liquid-glass iridescent flex items-center gap-3 rounded-full py-2 pl-6 pr-2">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (status !== "idle") setStatus("idle")
                }}
                placeholder="Enter your email"
                aria-label="Email address"
                aria-invalid={status === "error"}
                className="w-full bg-transparent text-base text-white outline-none placeholder:text-white/40"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex shrink-0 cursor-pointer items-center justify-center rounded-full bg-white p-3 text-black transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aurora-cyan"
              >
                {status === "success" ? (
                  <Check size={20} />
                ) : (
                  <ArrowRight size={20} />
                )}
              </button>
            </div>
          </form>

          <p
            aria-live="polite"
            className="px-4 text-sm leading-relaxed text-white"
          >
            {status === "success" ? (
              <span className="text-aurora-green">
                You're on the list — welcome to the curious.
              </span>
            ) : status === "error" ? (
              <span className="text-aurora-magenta">
                Please enter a valid email address.
              </span>
            ) : (
              "Stay updated with the latest news and insights. Subscribe to our newsletter today and never miss out on exciting updates."
            )}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.36 }}
          className="mt-6"
        >
          <a
            href="#about"
            className="liquid-glass inline-flex cursor-pointer items-center rounded-full px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-white/[0.06]"
          >
            Read the manifesto
          </a>
        </motion.div>
      </div>

      {/* Social footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="relative z-10 flex justify-center gap-4 pb-12"
      >
        {social.map((s) => {
          const Icon = s.icon
          return (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              className="liquid-glass flex size-11 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:text-white"
            >
              <Icon size={18} />
            </a>
          )
        })}
      </motion.div>
    </section>
  )
}
