import { FAQS } from "@/data"
import { FadeUp } from "@/components/FadeUp"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function Faq() {
  return (
    <section id="faq" className="bg-paper py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <FadeUp>
          <div className="lg:sticky lg:top-28">
            <span className="label-mono inline-block border-brutal bg-magenta px-2 py-1 text-ink">
              ( QUESTIONS )
            </span>
            <h2 className="mt-4 font-sans text-5xl font-bold uppercase leading-[0.9] tracking-tighter md:text-7xl">
              Frequently
              <br />
              <span className="text-outline">asked.</span>
            </h2>
            <p className="mt-4 max-w-sm font-mono text-sm leading-relaxed text-ink/70">
              Still unsure? Drop a line in the form below — no bots, no funnel,
              just a straight answer within a day.
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={0.08}>
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="flex flex-col gap-4"
          >
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="shadow-brutal-sm"
              >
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
