import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqs } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="auth-bg scroll-mt-24 py-24">
      <div className="mx-auto max-w-3xl px-5">
        <div className="text-center">
          <span className="eyebrow mb-4">Questions, answered</span>
          <h2 className="text-[clamp(2rem,4.2vw,3rem)] font-600">
            Frequently asked
          </h2>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-[var(--color-muted)]">
            The details procurement and security teams ask about most.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-card)] px-6 shadow-[var(--shadow-1)]">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-[var(--color-line-soft)]">
                <AccordionTrigger className="py-5 font-[var(--font-sans)] text-[1.05rem] font-600 text-[var(--color-navy)] hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[1rem] leading-relaxed text-[var(--color-muted)]">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
