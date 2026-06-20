import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Reveal } from "./Reveal"

const faqs = [
  {
    q: "how is my data encrypted?",
    a: "everything is encrypted with aes-256 at rest and tls 1.3 in transit. you hold the master keys, and they rotate automatically on a schedule you control.",
  },
  {
    q: "can i bring my own identity provider?",
    a: "yes. securify supports saml and oidc sso out of the box, plus scim provisioning, so your existing okta, azure ad or google workspace just works.",
  },
  {
    q: "what compliance standards do you cover?",
    a: "we continuously collect and map evidence for soc 2 type ii, gdpr, hipaa and iso 27001. export an auditor-ready report any time from the dashboard.",
  },
  {
    q: "what happens during an incident?",
    a: "anomaly detection alerts you in real time, isolates the affected scope, and on team plans and above our response team joins within minutes.",
  },
  {
    q: "is there a free plan?",
    a: "yes — the starter plan is free forever for a single workspace, with full end-to-end encryption and a basic audit log. no card required.",
  },
]

export function Faq() {
  return (
    <section id="faq" className="relative px-5 py-28 md:px-10">
      <div className="mx-auto max-w-3xl">
        <Reveal className="mb-10 text-center">
          <span className="jelly inline-block rounded-full px-4 py-1.5 text-xs text-white/70">
            support
          </span>
          <h2 className="hero-title mt-5 text-4xl font-medium text-white md:text-6xl">
            questions, answered
          </h2>
        </Reveal>

        <Reveal>
          <div className="clay rounded-[2rem] px-6 py-2 md:px-8">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-white/10"
                >
                  <AccordionTrigger className="py-5 text-base text-white hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-white/60">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
