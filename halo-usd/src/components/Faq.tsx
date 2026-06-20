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
    <section id="faq" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto grid max-w-[88rem] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <FadeUp>
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-iris-violet">
            Help
          </p>
          <h2
            className="font-display text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl"
            style={{ letterSpacing: "-0.03em" }}
          >
            Questions, answered.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need to know about holding, sending, and earning with
            USD Halo.
          </p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="glass-iris rounded-[2rem] p-3 md:p-5">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((f, i) => (
                <AccordionItem
                  key={f.q}
                  value={`item-${i}`}
                  className="border-b border-white/50 px-3"
                >
                  <AccordionTrigger className="cursor-pointer py-5 text-left font-display text-base font-semibold text-foreground hover:no-underline md:text-lg">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 pr-6 text-sm leading-relaxed text-muted-foreground md:text-base">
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
