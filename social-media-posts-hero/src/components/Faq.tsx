import { faqs } from "@/data"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { Sparkle } from "@/components/Doodles"

export function Faq() {
  return (
    <section id="faq" className="relative px-4 py-20 sm:px-6 scroll-mt-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="font-marker text-2xl text-primary">scribbled answers</p>
          <h2 className="font-hand mt-1 text-4xl font-bold text-ink sm:text-5xl">
            Questions, answered
          </h2>
        </div>

        <Sparkle className="absolute right-[12%] top-12 size-8 text-accent/50 doodle-float" />

        <Accordion type="single" collapsible className="mt-12 space-y-4">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
