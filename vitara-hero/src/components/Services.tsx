import {
  Activity,
  Brain,
  HeartPulse,
  Microscope,
  CalendarCheck,
  ShieldCheck,
} from "lucide-react"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

const SERVICES = [
  {
    icon: Brain,
    title: "AI Symptom Triage",
    body: "Describe how you feel in plain language. MedAI maps it against millions of clinical records and routes you to the right next step.",
    tint: "var(--color-soft-blue-tint)",
    accent: "var(--color-soft-blue)",
    span: "lg:col-span-2",
  },
  {
    icon: Activity,
    title: "Continuous Vitals",
    body: "Sync wearables for real-time trends — flagged before they become problems.",
    tint: "var(--color-soft-green-tint)",
    accent: "var(--color-soft-green)",
    span: "",
  },
  {
    icon: Microscope,
    title: "Lab Insight Engine",
    body: "Upload bloodwork; get plain-English interpretations.",
    tint: "var(--color-soft-violet-tint)",
    accent: "var(--color-soft-violet)",
    span: "",
  },
  {
    icon: HeartPulse,
    title: "Personalized Plans",
    body: "Wellness plans tuned to your biology, habits and goals — adjusted weekly as your data evolves.",
    tint: "var(--color-soft-pink-tint)",
    accent: "var(--color-soft-pink)",
    span: "lg:col-span-2",
  },
  {
    icon: CalendarCheck,
    title: "Care Concierge",
    body: "Book clinicians, refills and follow-ups in one tap.",
    tint: "var(--color-soft-blue-tint)",
    accent: "var(--color-soft-blue)",
    span: "",
  },
  {
    icon: ShieldCheck,
    title: "Private by Default",
    body: "Encrypted end-to-end. Your data is yours — always.",
    tint: "var(--color-soft-green-tint)",
    accent: "var(--color-soft-green)",
    span: "",
  },
]

export function Services() {
  return (
    <section id="services" className="px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-soft-blue">
              Services
            </p>
            <h2 className="font-serif text-3xl font-bold leading-[1.05] text-ink md:text-5xl">
              Everything your care needs, softly connected
            </h2>
            <p className="mt-4 text-lg text-ink-soft">
              Six intelligent surfaces working as one — preventive, personal and
              always in your corner.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.06} className={s.span}>
              <article className="soft-raised group h-full rounded-[1.75rem] p-7 transition-soft hover:-translate-y-1">
                <span
                  className="grid size-14 place-items-center rounded-2xl transition-soft"
                  style={{ background: s.tint }}
                >
                  <s.icon
                    className="size-6"
                    style={{ color: s.accent }}
                    strokeWidth={2.25}
                  />
                </span>
                <h3 className="mt-5 font-serif text-xl font-bold text-ink">
                  {s.title}
                </h3>
                <p className={cn("mt-2 text-[15px] leading-relaxed text-ink-soft")}>
                  {s.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
