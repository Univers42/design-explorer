import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="border-b border-line">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 py-16 lg:grid-cols-12 lg:py-24">
          {/* sticky label/title column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <div className="mb-6 flex items-center gap-3">
                <span className="swiss-index text-sm text-accent">[07]</span>
                <span className="swiss-label text-ink-mute">FAQ</span>
              </div>
              <h2 className="swiss-display text-[clamp(2.25rem,6vw,4rem)] text-ink">
                Questions,
                <br />
                answered
              </h2>
              <p className="mt-6 max-w-xs text-sm leading-relaxed text-ink-mute">
                Still unsure? Write to us below — real answers from the people
                doing the work.
              </p>
            </div>
          </div>

          {/* accordion column */}
          <div className="lg:col-span-8">
            <Accordion type="single" collapsible defaultValue="faq-0">
              {FAQS.map((f, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger>
                    <span className="flex items-baseline gap-4">
                      <span className="swiss-index text-xs text-accent">
                        0{i + 1}
                      </span>
                      {f.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  )
}
