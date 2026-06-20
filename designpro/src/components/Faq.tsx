import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const FAQS = [
  {
    q: "Do I need to be a designer already?",
    a: "No. The Foundations imprint assumes you can think clearly and want to design products. We meet you at problem-framing, not pixel-pushing.",
  },
  {
    q: "How much time per week?",
    a: "Plan for 10–12 hours: one live studio, one critique, and self-directed work on your case studies. It is a cohort, so showing up matters.",
  },
  {
    q: "Is it really all on paper?",
    a: "The brief and your crit notes are printed by design — it slows you down in the right places. The work itself ships in your tools of choice.",
  },
  {
    q: "What happens after I graduate?",
    a: "You leave with three publish-ready case studies and warm intros to our 40+ hiring partners. 92% of cohort grads place within 90 days.",
  },
  {
    q: "Is there a refund policy?",
    a: "Yes — full refund within the first two weeks of the cohort, no questions, as long as the brief is returned.",
  },
]

export default function Faq() {
  return (
    <section id="faq" className="border-t border-ink bg-paper-2">
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="border-b-2 border-ink pb-6 text-center">
          <span className="label">Marginalia</span>
          <h2 className="mt-2 font-display text-3xl font-medium sm:text-5xl">
            Questions, answered
          </h2>
        </div>

        <Accordion type="single" collapsible className="mt-6">
          {FAQS.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`item-${i}`}
              className="border-b border-rule"
            >
              <AccordionTrigger className="py-5 font-display text-lg font-medium text-ink hover:no-underline sm:text-xl">
                <span className="flex items-baseline gap-3">
                  <span className="font-mono text-xs tracking-widest pencil">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {f.q}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-5 pl-9 font-body text-[0.95rem] leading-relaxed text-ink-2">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
