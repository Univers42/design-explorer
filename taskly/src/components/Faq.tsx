import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqs } from "@/data"
import { Reveal } from "./Reveal"

export function Faq() {
  return (
    <section id="faq" className="px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <span className="nm-inset-sm inline-block rounded-full px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.15em] text-accent">
            FAQ
          </span>
          <h2 className="mt-5 text-[clamp(2rem,4.5vw,3rem)] font-extrabold text-ink">
            Questions, answered softly
          </h2>
        </Reveal>

        <Reveal className="mt-12">
          <div className="nm-raised rounded-[28px] p-3 sm:p-4">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-none px-3"
                >
                  <AccordionTrigger className="py-5 text-[16px] font-bold text-ink hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[15px] font-medium leading-relaxed text-ink-soft">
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
