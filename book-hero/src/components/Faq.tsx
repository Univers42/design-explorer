import { FadeUp } from "@/components/FadeUp"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <FadeUp className="text-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-fuchsia uppercase">
            Questions
          </p>
          <h2 className="mt-3 font-serif text-4xl font-black tracking-tight sm:text-5xl">
            Clear <span className="text-gradient">answers.</span>
          </h2>
        </FadeUp>

        <FadeUp delay={0.1} className="mt-12">
          <div className="glass glass-sheen rounded-[2rem] px-6 py-2 sm:px-9">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-white/50"
                >
                  <AccordionTrigger className="py-5 font-serif text-lg font-semibold hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
