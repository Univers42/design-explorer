import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"
import { FadeUp } from "./FadeUp"

export function Faq() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <div className="mb-12 text-center">
        <FadeUp>
          <p className="mb-3 inline-block -rotate-1 border-[2.5px] border-marker bg-highlight px-3 py-1 font-mono-raw text-xs font-bold uppercase tracking-wider text-marker shadow-stamp">
            Stuff people ask
          </p>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-marker sm:text-5xl">
            Questions, answered straight.
          </h2>
        </FadeUp>
      </div>

      <FadeUp delay={0.15}>
        <Accordion
          type="single"
          collapsible
          className="kraft-panel sketch-box-2 shadow-stamp space-y-0 p-2 sm:p-4"
        >
          {FAQS.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="border-b-2 border-dashed border-pencil/40 last:border-b-0"
            >
              <AccordionTrigger className="px-2 py-5 font-display text-base font-bold text-marker hover:no-underline sm:text-lg [&>svg]:text-clay">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="px-2 font-mono-raw text-sm leading-relaxed text-pencil">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </FadeUp>
    </section>
  )
}
