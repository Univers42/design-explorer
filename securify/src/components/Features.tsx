import { motion } from "motion/react"
import {
  ShieldCheck,
  Lock,
  Fingerprint,
  Radar,
  KeyRound,
  ServerCog,
} from "lucide-react"
import { Reveal } from "./Reveal"

const features = [
  {
    icon: Lock,
    title: "end-to-end encryption",
    body: "aes-256 at rest, tls 1.3 in transit. keys you control, rotated automatically.",
    glow: "var(--color-jelly-blue)",
  },
  {
    icon: Fingerprint,
    title: "zero-trust access",
    body: "every request verified. granular roles, sso, and step-up auth built in.",
    glow: "var(--color-jelly-pink)",
  },
  {
    icon: Radar,
    title: "live threat detection",
    body: "anomaly models watch your perimeter 24/7 and alert before damage spreads.",
    glow: "var(--color-jelly-mint)",
  },
  {
    icon: KeyRound,
    title: "secrets vault",
    body: "store tokens, keys and certs in a hardened, audited, version-tracked vault.",
    glow: "var(--color-jelly-blue)",
  },
  {
    icon: ServerCog,
    title: "compliance autopilot",
    body: "soc 2, gdpr and hipaa evidence collected and mapped continuously.",
    glow: "var(--color-jelly-pink)",
  },
  {
    icon: ShieldCheck,
    title: "immutable audit log",
    body: "tamper-proof trail of every action — exportable, searchable, forever.",
    glow: "var(--color-jelly-mint)",
  },
]

const spring = { type: "spring" as const, stiffness: 260, damping: 18 }

export function Features() {
  return (
    <section id="platform" className="relative px-5 py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-14 max-w-2xl">
          <span className="jelly inline-block rounded-full px-4 py-1.5 text-xs text-white/70">
            the platform
          </span>
          <h2 className="hero-title mt-5 text-4xl font-medium text-white md:text-6xl">
            security you can{" "}
            <span className="chrome-text">feel</span>
          </h2>
          <p className="mt-4 text-white/60">
            every control is squishy, responsive, and obvious — defence that
            never gets in your way.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <Reveal key={f.title} delay={i * 0.06}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={spring}
                  className="clay clay-press tactile group h-full cursor-pointer rounded-[1.75rem] p-7"
                >
                  <div
                    className="gloss tactile mb-5 flex h-14 w-14 items-center justify-center rounded-2xl"
                    style={{
                      background: `radial-gradient(120% 120% at 30% 20%, ${f.glow}, rgba(255,255,255,0.05))`,
                      boxShadow: `0 10px 24px -8px ${f.glow}`,
                    }}
                  >
                    <Icon className="h-7 w-7 text-black/80" strokeWidth={2} />
                  </div>
                  <h3 className="text-lg font-medium text-white">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">
                    {f.body}
                  </p>
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
