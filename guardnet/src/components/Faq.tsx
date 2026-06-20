import { FadeUp } from "@/components/FadeUp"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const FAQS = [
  {
    q: "What does “zero-knowledge” actually mean here?",
    a: "Encryption and key derivation happen on your devices. guardnet only ever stores ciphertext, so we are technically unable to read your files — and there is nothing readable to disclose, even under legal compulsion.",
  },
  {
    q: "What happens if we lose our keys?",
    a: "You can enable a Shamir-split recovery quorum across trusted admins or bring your own HSM. We never hold a master key, so recovery is entirely under your control by design.",
  },
  {
    q: "How fast can we deploy?",
    a: "Most teams are live the same day. Drop in an SDK or connect SSO, point your buckets at guardnet, and existing data is re-sealed in the background with zero downtime.",
  },
  {
    q: "Does end-to-end encryption slow transfers down?",
    a: "No. Sealing happens with hardware-accelerated AES-256-GCM and the private mesh routes around congestion, so most workloads see equal or faster transfer times than an unprotected path.",
  },
  {
    q: "Which compliance frameworks are covered?",
    a: "guardnet is SOC 2 Type II and ISO 27001 certified, supports GDPR and HIPAA workflows out of the box, and offers FedRAMP-ready controls on the Enterprise plan.",
  },
  {
    q: "Can we self-host?",
    a: "Yes. Enterprise customers can run guardnet single-tenant in their own cloud or fully on-prem, with the same console and the same zero-knowledge guarantees.",
  },
]

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 px-5 py-24 sm:px-6 md:px-10">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <FadeUp>
          <span className="text-xs tracking-[0.25em] text-white/50 uppercase">
            faq
          </span>
          <h2 className="hero-title font-display mt-4 text-4xl font-medium tracking-tight sm:text-5xl">
            questions, answered straight.
          </h2>
          <p className="mt-5 text-sm font-light text-white/60">
            Still unsure?{" "}
            <a
              href="#contact"
              className="cursor-pointer text-white underline underline-offset-4 hover:text-signal"
            >
              Talk to our security team
            </a>
            .
          </p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="rounded-2xl border border-white/10 bg-card px-5"
          >
            {FAQS.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="border-white/10"
              >
                <AccordionTrigger className="cursor-pointer py-5 text-left text-base font-normal text-white hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm font-light leading-relaxed text-white/65">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeUp>
      </div>
    </section>
  )
}
