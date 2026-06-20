import { FadeUp } from "@/components/FadeUp"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqs } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="relative bg-chaos-purple py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <FadeUp rotate={-1}>
          <h2 className="mb-10 text-center font-black text-5xl uppercase leading-none tracking-tighter text-paper sm:text-7xl">
            actual
            <span className="font-shade ml-3 text-chaos-yellow">questions</span>
          </h2>
        </FadeUp>

        <FadeUp delay={0.1}>
          <Accordion type="single" collapsible className="flex flex-col gap-4">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeUp>
      </div>
    </section>
  )
}
