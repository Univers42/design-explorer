import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { Reveal } from "@/components/Reveal"

const FAQS = [
  {
    q: "How fast can I get set up?",
    a: "Most teams are running their first automation in under five minutes. Connect a tool, pick a trigger, and Stellar handles the rest with guided, tactile setup.",
  },
  {
    q: "Which tools do you integrate with?",
    a: "Over 200, including Slack, Notion, Linear, GitHub, HubSpot, Google Workspace and Zapier. New connectors ship weekly.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. We are SOC 2 Type II compliant with SSO, SCIM, granular roles and full audit logs. Data is encrypted in transit and at rest.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Absolutely. There are no lock-in contracts. Cancel from your dashboard in two clicks and keep access until the end of your billing period.",
  },
  {
    q: "Do you offer a free trial?",
    a: "Every paid plan includes a 14-day free trial with no credit card required. You only pay if you decide to keep going.",
  },
]

export function Faq() {
  return (
    <section id="faq" className="bg-zinc-50 px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <span className="font-mono-label text-[11px] text-ai">FAQ</span>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Questions, answered
          </h2>
          <p className="mt-4 text-lg text-zinc-600">
            Still curious? Drop us a line below and a human replies within a day.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <Accordion type="single" collapsible defaultValue="0" className="space-y-3">
            {FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={String(i)}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
