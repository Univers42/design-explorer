import { faqs } from "@/data"
import { Reveal } from "@/components/Reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function Faq() {
  return (
    <section id="faq" className="px-4 py-20 md:py-28">
      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <p className="font-mono text-sm uppercase tracking-widest text-voice">
            Questions
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold tracking-tightest md:text-5xl">
            Good to know
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Voice-first, multimodal, and accessible by design. Here is what
            people ask before they start talking.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="ambient-card rounded-3xl px-6 py-2 md:px-8">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-[15px] leading-relaxed text-muted-foreground">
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
