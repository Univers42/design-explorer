import { Reveal } from "@/components/Reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    q: "Does Kresna replace my CRM?",
    a: "No — it supercharges it. Kresna does two-way sync with Salesforce, HubSpot and Pipedrive, so your CRM stays the source of truth while Kresna handles the busywork around it.",
  },
  {
    q: "Will the AI sound like a robot?",
    a: "It writes in your voice. During setup you give it tone, examples and guardrails. Every message can be approved before sending, or you can let high-confidence replies autopilot.",
  },
  {
    q: "How long does setup take?",
    a: "Most teams are live in under 30 minutes. Connect your inbox and CRM, pick a playbook template, and Kresna starts enriching and sequencing the same day.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. We're SOC 2 Type II compliant with SSO, role-based access and audit logs on the Scale plan. Your data is encrypted in transit and at rest, and never used to train shared models.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Absolutely. No lock-in contracts on Starter or Growth. Cancel from the dashboard and you keep access until the end of your billing period.",
  },
]

export function Faq() {
  return (
    <section id="faq" className="px-3 py-20 sm:px-5 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <span className="nb-tag bg-pop-cyan">// FAQ</span>
          <h2 className="mt-5 text-4xl sm:text-5xl">
            Questions, <br />
            <span className="hand text-pop-red">answered.</span>
          </h2>
          <p className="mt-4 max-w-xs text-base font-500 text-ink/75">
            Still curious? Drop us a line below and a human (not a bot) replies within a day.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion type="single" collapsible defaultValue="item-0" className="flex flex-col gap-4">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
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
