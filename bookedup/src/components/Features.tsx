import { motion } from "motion/react"
import {
  CalendarClock,
  Bell,
  CreditCard,
  Workflow,
  Globe2,
  ShieldCheck,
} from "lucide-react"
import { DeepShadowIcon } from "@/components/SoftPrimitives"

const FEATURES = [
  {
    Icon: CalendarClock,
    title: "Smart scheduling",
    body: "Two-way calendar sync, buffers and timezone detection. Clients only ever see slots you can actually keep.",
    span: "lg:col-span-2",
  },
  {
    Icon: Bell,
    title: "Automated reminders",
    body: "Email + SMS nudges that cut no-shows by up to 38%.",
    span: "",
  },
  {
    Icon: CreditCard,
    title: "Take deposits",
    body: "Collect payment at booking. Stripe-backed, instant.",
    span: "",
  },
  {
    Icon: Workflow,
    title: "Lead funnels",
    body: "Route every enquiry into the right consultation flow, automatically — from first click to confirmed call.",
    span: "lg:col-span-2",
  },
  {
    Icon: Globe2,
    title: "Branded pages",
    body: "Your booking page, your brand. No code required.",
    span: "",
  },
  {
    Icon: ShieldCheck,
    title: "Private & secure",
    body: "GDPR-ready, encrypted, and SOC 2 in progress.",
    span: "",
  },
]

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 px-4 py-20">
      <div className="mx-auto max-w-[1180px]">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#D6452C]">
            Everything in one soft place
          </span>
          <h2 className="mt-3 text-balance text-4xl font-extrabold tracking-[-0.02em] text-[#202020] sm:text-5xl">
            A calendar that fills itself
          </h2>
          <p className="mt-4 text-lg text-[#5b6473]">
            From the first enquiry to the confirmed consultation, BookedUp
            handles the busywork so you can do the work that matters.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.article
              key={f.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
              className={`soft-raised group rounded-[20px] p-7 transition-transform duration-300 hover:-translate-y-1 ${f.span}`}
            >
              <DeepShadowIcon
                Icon={f.Icon}
                className="h-12 w-12"
                iconClassName="h-5 w-5"
              />
              <h3 className="mt-5 text-xl font-bold tracking-tight text-[#202020]">
                {f.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#5b6473]">
                {f.body}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
