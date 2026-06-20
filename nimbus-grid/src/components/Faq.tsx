import { FadeUp } from "./FadeUp"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { faqs } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="relative py-24">
      <div className="mx-auto grid max-w-[1180px] gap-12 px-4 lg:grid-cols-[0.8fr_1.2fr]">
        <FadeUp>
          <span className="eyebrow">FAQ</span>
          <h2
            className="mt-3 font-normal leading-[1.05]"
            style={{ fontSize: "clamp(26px,3vw,42px)" }}
          >
            Answers, layered top to bottom.
          </h2>
          <p className="mt-4 max-w-sm text-muted">
            Still curious? The team replies in hours, not days. Reach out below
            and we will provision a sandbox for you.
          </p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="layer-card elev-3 rounded-3xl p-3 sm:p-5">
            <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem
                  key={f.q}
                  value={`item-${i}`}
                  className="border-line px-3"
                >
                  <AccordionTrigger className="text-base text-ink hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted">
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
