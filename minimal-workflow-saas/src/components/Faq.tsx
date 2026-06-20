import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { Reveal } from "./Reveal"

const FAQS = [
  {
    q: "Do I need to write any documentation myself?",
    a: "No. You run your process once and Script captures every step, then composes a clean, annotated manual for you. You only edit if you want to.",
  },
  {
    q: "How is Script different from a regular wiki?",
    a: "Wikis go stale the moment they're written. Script playbooks are living tiles — steps tick off as work happens, and changes are versioned automatically.",
  },
  {
    q: "Can I branch a workflow by role?",
    a: "Yes. Any step can fork into role-specific paths — admins, new hires and ops each see only what's relevant to them.",
  },
  {
    q: "Is my data secure?",
    a: "Every change is stored in an immutable, audit-ready history. The Scale plan adds SSO, SCIM provisioning and custom SLAs.",
  },
  {
    q: "What happens when my free trial ends?",
    a: "Nothing breaks. Your playbooks stay read-only on the Solo tier until you upgrade — no surprise lock-outs.",
  },
]

export default function Faq() {
  return (
    <section id="faq" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-[var(--bento-gap)] md:grid-cols-12">
        <Reveal className="bento dot-grid flex flex-col justify-between p-7 md:col-span-4">
          <div>
            <span className="step-tag text-[color:var(--color-primary)]">// help</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--color-ink)]">
              Questions, answered
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-[var(--color-ink-soft)]">
              Everything you need to know before you ship your first playbook.
            </p>
          </div>
          <a
            href="#cta"
            className="mt-8 inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-2xl bg-[color:var(--color-primary)] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(79,70,229,0.8)] transition-all hover:-translate-y-0.5 hover:bg-[#443dd4]"
          >
            Still curious? Talk to us
          </a>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-8">
          <Accordion type="single" collapsible defaultValue="item-0" className="space-y-3">
            {FAQS.map((f, i) => (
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
