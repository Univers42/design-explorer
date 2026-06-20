import { motion } from "motion/react"
import { Link2, CalendarCheck, Sparkles } from "lucide-react"

const STEPS = [
  {
    Icon: Link2,
    step: "01",
    title: "Connect your calendar",
    body: "Link Google, Outlook or iCloud in seconds. BookedUp learns your availability and never double-books.",
  },
  {
    Icon: CalendarCheck,
    step: "02",
    title: "Share your booking page",
    body: "Drop your branded link anywhere — site, bio, email. Leads pick a slot that actually works.",
  },
  {
    Icon: Sparkles,
    step: "03",
    title: "Let it run on autopilot",
    body: "Confirmations, reminders and follow-ups fire automatically. You just show up to the call.",
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 px-4 py-20">
      <div className="mx-auto max-w-[1180px]">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#4f8ff0]">
            Up and running in minutes
          </span>
          <h2 className="mt-3 text-balance text-4xl font-extrabold tracking-[-0.02em] text-[#202020] sm:text-5xl">
            Three soft steps to booked
          </h2>
        </div>

        <div className="relative mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="soft-raised relative rounded-[22px] p-8"
            >
              <span className="soft-pressed mb-6 flex h-14 w-14 items-center justify-center rounded-2xl text-[#202020]">
                <s.Icon className="h-6 w-6" />
              </span>
              <span className="absolute right-7 top-7 text-3xl font-black text-[#cfd6e2]">
                {s.step}
              </span>
              <h3 className="text-xl font-bold tracking-tight text-[#202020]">
                {s.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#5b6473]">
                {s.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
