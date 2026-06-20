import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Reveal } from "@/components/Reveal"
import { faqs } from "@/lib/data"

export function Faq() {
  return (
    <section id="faq" className="border-t border-border bg-muted/40 py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <Badge variant="brand" className="mb-4">FAQ</Badge>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Questions, answered
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need to know before you switch to Orbio.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 rounded-2xl border border-border bg-card px-6 shadow-sm sm:px-8">
          <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
