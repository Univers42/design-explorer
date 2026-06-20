import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Reveal } from "./Reveal"

const FAQS = [
  {
    q: "Is Vitara a replacement for my doctor?",
    a: "No. Vitara augments your care — it surfaces insights, flags trends and helps you prepare. Concierge members can also book real clinician visits, but Vitara never replaces professional diagnosis.",
  },
  {
    q: "How is my health data protected?",
    a: "Everything is encrypted end-to-end and stored in HIPAA-aligned infrastructure. You own your data and can export or delete it at any time.",
  },
  {
    q: "Which devices and labs can I connect?",
    a: "Apple Health, Google Fit, Oura, Garmin and most major wearables sync automatically. Lab results can be uploaded as PDFs or pulled from connected providers.",
  },
  {
    q: "How fast do I get my first plan?",
    a: "Most members receive a personalized wellness plan in under three minutes after completing their first Wellness Check.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Plans are month-to-month (or annual with a discount). Cancel in one tap — no calls, no friction.",
  },
]

export function Resources() {
  return (
    <section id="resources" className="px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-soft-violet">
              Resources
            </p>
            <h2 className="font-serif text-3xl font-bold leading-[1.05] text-ink md:text-5xl">
              Questions, answered softly
            </h2>
            <p className="mt-4 max-w-md text-lg text-ink-soft">
              Everything you need to feel confident before you start your care
              intelligence journey.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="soft-raised rounded-[2rem] px-6 py-3 md:px-8">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((f, i) => (
                <AccordionItem
                  key={f.q}
                  value={`item-${i}`}
                  className="border-b border-[var(--color-border)] last:border-b-0"
                >
                  <AccordionTrigger className="py-5 font-serif text-base font-bold text-ink hover:no-underline md:text-lg">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-[15px] leading-relaxed text-ink-soft">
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
