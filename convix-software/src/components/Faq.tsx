import { Reveal } from "./Reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion"
import { faqs } from "@/data"

export function Faq() {
  return (
    <section className="bg-[#ededed] py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4">
        <Reveal>
          <div className="text-center">
            <h2
              className="text-balance text-neutral-900"
              style={{
                fontSize: "clamp(26px, 4.5vw, 42px)",
                lineHeight: 1.1,
                fontWeight: 500,
                letterSpacing: "-0.02em",
              }}
            >
              Questions, <span className="font-serif-italic">answered</span>
            </h2>
            <p className="mt-4 text-[15px] text-neutral-600">
              Everything you need to know before moving your agency to Convix.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 rounded-2xl border border-neutral-200 bg-white px-6 shadow-sm">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`item-${i}`}>
                  <AccordionTrigger className="text-[16px] font-medium text-neutral-900 hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[14px] leading-relaxed text-neutral-600">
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
