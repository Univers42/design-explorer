import { motion } from "motion/react"
import {
  Zap,
  ShieldCheck,
  Repeat,
  Globe2,
  Bell,
  LineChart,
} from "lucide-react"
import { Reveal } from "./Reveal"

const FEATURES = [
  {
    icon: Zap,
    title: "Sub-second sends",
    body: "Money lands the instant you lift your finger. No spinners that lie.",
  },
  {
    icon: ShieldCheck,
    title: "Biometric guard",
    body: "Every send is confirmed with a tactile press + biometric in one motion.",
  },
  {
    icon: Repeat,
    title: "Smart autopilot",
    body: "Rules that move money for you, with a gentle nudge you can undo.",
  },
  {
    icon: Globe2,
    title: "150+ currencies",
    body: "Swipe to switch currency — live rates animate as you slide.",
  },
  {
    icon: Bell,
    title: "Feel every event",
    body: "Subtle haptics and state badges for paid, pending, and failed.",
  },
  {
    icon: LineChart,
    title: "Live insights",
    body: "Balances count up in real time as transactions settle.",
  },
]

export function Features() {
  return (
    <section id="features" className="bg-white px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-inter text-sm font-semibold tracking-wide text-[#5c3779] uppercase">
            Built on micro-interactions
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-3 max-w-2xl font-manrope text-3xl font-semibold tracking-[-0.02em] text-[#00041f] md:text-5xl">
            Small details that make money feel{" "}
            <span className="brand-grad">effortless.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={0.05 * i}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="grad-ring sheen group h-full rounded-3xl border border-[rgba(0,4,31,0.08)] bg-white p-7 shadow-[0_10px_30px_-22px_rgba(0,4,31,0.5)]"
              >
                <div className="tactile mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-[#eff4ff] text-[#5c3779] transition-colors duration-150 group-hover:brand-grad-bg group-hover:text-white">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="font-manrope text-xl font-semibold text-[#00041f]">
                  {f.title}
                </h3>
                <p className="mt-2 font-inter text-[15px] leading-relaxed text-[#49484f]">
                  {f.body}
                </p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
