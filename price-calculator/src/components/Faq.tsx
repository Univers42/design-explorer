import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqs } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="border-b border-line bg-paper">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-12 gap-x-4 py-10 md:py-14">
          {/* left rail */}
          <div className="col-span-12 lg:col-span-4">
            <span className="kicker">FAQ</span>
            <h2 className="mt-5 max-w-sm text-3xl font-bold tracking-tight md:text-4xl">
              Questions, answered before you ask.
            </h2>
            <p className="mt-4 max-w-xs text-base text-muted">
              Everything about how the estimate becomes the invoice.
            </p>
          </div>

          {/* accordion */}
          <div className="col-span-12 mt-8 lg:col-span-8 lg:mt-0">
            <Accordion type="single" collapsible defaultValue="item-0">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`item-${i}`}>
                  <AccordionTrigger>
                    <span className="flex items-baseline gap-4">
                      <span className="tnum font-mono text-sm text-accent">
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
