import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"

export default function Faq() {
  return (
    <section id="faq" className="border-b border-ink">
      <div className="swiss-container py-16 md:py-24">
        <div className="swiss-grid">
          <div className="col-span-12 lg:col-span-4">
            <div className="mono-label text-signal mb-4">06 / FAQ</div>
            <h2 className="text-4xl md:text-5xl font-extrabold">
              Questions,
              <br />
              answered.
            </h2>
            <p className="mt-6 text-ink-2 leading-relaxed max-w-xs">
              The technical detail behind frame-accurate, accessible pointer
              motion.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6 mt-8 lg:mt-0">
            <Accordion type="single" collapsible defaultValue="item-0">
              {FAQS.map((f, i) => (
                <AccordionItem key={f.q} value={`item-${i}`}>
                  <AccordionTrigger>{f.q}</AccordionTrigger>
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
