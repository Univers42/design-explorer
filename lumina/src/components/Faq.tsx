import { FAQS } from "@/data"
import { FadeUp } from "./FadeUp"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion"

export function Faq() {
  return (
    <section
      id="faq"
      className="relative z-10 mx-auto w-full max-w-3xl scroll-mt-28 px-4 py-20 md:py-28"
    >
      <FadeUp className="text-center">
        <span className="glass glass-sheen inline-block rounded-full px-4 py-1.5 text-xs font-medium text-white/70">
          FAQ
        </span>
        <h2 className="mt-5 text-balance text-4xl font-medium tracking-tight text-white md:text-5xl">
          Questions, <span className="gradient-text">clarified</span>
        </h2>
      </FadeUp>

      <FadeUp delay={0.1} className="mt-10">
        <div className="glass glass-sheen rounded-3xl px-5 py-2 md:px-8">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((item, i) => (
              <AccordionItem
                key={item.q}
                value={`item-${i}`}
                className="border-white/10"
              >
                <AccordionTrigger className="cursor-pointer py-5 text-base text-white hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-white/65">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </FadeUp>
    </section>
  )
}
