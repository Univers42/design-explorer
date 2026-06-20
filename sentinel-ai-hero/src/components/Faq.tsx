import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"

export function Faq() {
  return (
    <section
      id="faq"
      className="border-y border-border bg-card/40"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[0.8fr_1.2fr] lg:px-16">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
            // FAQ
          </span>
          <h2 className="mt-4 text-3xl font-bold uppercase tracking-tight text-foreground md:text-5xl">
            Questions,{" "}
            <span className="rgb-split text-foreground">answered.</span>
          </h2>
          <p className="mt-4 font-mono text-sm text-muted-foreground">
            Still unsure? Drop us a line below and a security architect will get
            back within one business day.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {FAQS.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="border-border"
            >
              <AccordionTrigger className="cursor-pointer py-5 text-left text-base font-medium text-foreground hover:no-underline hover:text-primary">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="font-mono text-[13px] leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
