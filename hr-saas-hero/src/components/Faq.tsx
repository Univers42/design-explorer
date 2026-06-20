import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"
import { Reveal } from "./Reveal"

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-[1200px] px-5 py-28 sm:px-8 sm:py-40">
      <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-20">
        <Reveal>
          <div className="md:sticky md:top-32">
            <p className="label-kicker text-ink-soft/55">FAQ</p>
            <h2 className="type-giant mt-6">
              Good{" "}
              <span className="serif-italic" style={{ fontSize: "1.15em" }}>
                questions
              </span>
              .
            </h2>
            <p className="mt-6 max-w-[34ch] text-[1.02rem] leading-relaxed text-ink-soft/70">
              Everything you need to know before you switch your team to
              Peoplekit. Still stuck? Reach us any time.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-line"
              >
                <AccordionTrigger className="py-6 text-left text-[1.15rem] font-medium leading-snug hover:no-underline sm:text-[1.35rem]">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 pr-8 text-[1rem] leading-relaxed text-ink-soft/75">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
