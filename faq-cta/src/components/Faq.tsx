import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FadeDown } from "@/components/FadeDown"
import { faqs } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 px-5 pb-4 pt-20">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <FadeDown>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
              FAQ
            </p>
          </FadeDown>
          <FadeDown delay={0.08}>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tighter-custom md:text-5xl">
              Questions, answered.
            </h2>
          </FadeDown>
        </div>

        <FadeDown delay={0.14}>
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="mt-10 rounded-2xl border border-border bg-white px-6"
          >
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
                <AccordionTrigger className="py-5 text-base font-semibold text-neutral-900 hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[15px] leading-relaxed text-neutral-600">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeDown>
      </div>
    </section>
  )
}
