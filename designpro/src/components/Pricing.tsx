import { Check } from "lucide-react"
import { motion } from "motion/react"

const PLANS = [
  {
    name: "Auditor",
    price: "$1,200",
    note: "self-paced reading",
    feature: [
      "All 4 imprints, recorded",
      "Printable brief pack",
      "Community studio access",
      "Certificate of completion",
    ],
    feature_on: false,
  },
  {
    name: "Cohort",
    price: "$4,800",
    note: "16-week live studio",
    feature: [
      "Everything in Auditor",
      "Live weekly critique",
      "1:6 mentor ratio",
      "Portfolio Press editing",
      "Hiring-partner intros",
    ],
    feature_on: true,
  },
  {
    name: "Studio Team",
    price: "Let’s talk",
    note: "for design orgs",
    feature: [
      "Private cohort",
      "Tailored brief & rubric",
      "On-site critique days",
      "Manager dashboards",
    ],
    feature_on: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="border-t border-ink bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex items-end justify-between border-b-2 border-ink pb-6">
          <h2 className="font-display text-3xl font-medium sm:text-5xl">
            Enrollment
          </h2>
          <span className="label hidden sm:inline">Next cohort · limited seats</span>
        </div>

        <div className="mt-10 grid gap-px bg-ink lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className={
                "flex flex-col p-7 sm:p-9 " +
                (p.feature_on ? "bg-ink text-paper" : "bg-paper text-ink")
              }
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-medium">{p.name}</h3>
                {p.feature_on && (
                  <span className="bg-stamp px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-widest text-paper">
                    Most chosen
                  </span>
                )}
              </div>
              <div className="mt-6 font-display text-4xl font-semibold sm:text-5xl">
                {p.price}
              </div>
              <div
                className={
                  "label mt-1 " + (p.feature_on ? "text-paper-3" : "")
                }
              >
                {p.note}
              </div>

              <ul className="mt-7 space-y-3 border-t pt-6 font-body text-[0.95rem]"
                  style={{ borderColor: p.feature_on ? "rgba(253,251,247,0.25)" : undefined }}>
                {p.feature.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check className={"mt-0.5 h-4 w-4 shrink-0 " + (p.feature_on ? "" : "text-stamp")} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#apply"
                className={
                  "mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 font-mono text-xs uppercase tracking-widest transition-none " +
                  (p.feature_on
                    ? "bg-paper text-ink hover:bg-stamp hover:text-paper"
                    : "border border-ink text-ink hover:bg-ink hover:text-paper")
                }
              >
                {p.name === "Studio Team" ? "Contact us" : "Reserve a seat"}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
