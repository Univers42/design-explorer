import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"

/* Swiss FAQ — asymmetric: sticky label column + hairline accordion list. */
export function Faq() {
  return (
    <section id="faq" className="border-t border-line bg-paper-2">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-12 gap-x-4 gap-y-10 py-14 md:py-24">
          <div className="col-span-12 lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <span className="label flex items-center gap-3">
                <span className="inline-block size-2 bg-accent" />
                04 — Index of questions
              </span>
              <h2 className="mt-6 max-w-[14ch] font-display text-[32px] leading-[1.05] font-medium tracking-[-0.02em] text-ink md:text-[44px]">
                Everything, on the record.
              </h2>
              <p className="mt-5 max-w-[36ch] text-[15px] leading-relaxed text-mute">
                Still unanswered? Reach the team directly — we answer in plain
                language.
              </p>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <Accordion type="single" collapsible defaultValue="item-0">
              {FAQS.map((f, i) => (
                <AccordionItem key={f.q} value={`item-${i}`}>
                  <AccordionTrigger>
                    <span className="flex items-start gap-4">
                      <span className="mt-1 font-mono text-[12px] text-mute tabular">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {f.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <span className="block pl-9">{f.a}</span>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  )
}
