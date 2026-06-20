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
    <section className="layer-bg relative py-24 sm:py-32">
      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <span className="font-akshar text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
            FAQ
          </span>
          <h2 className="mt-3 font-akshar text-3xl font-medium leading-tight tracking-[-0.02em] text-foreground sm:text-4xl">
            Questions, <span className="heading-gradient">answered</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need to know about working with NEXUS. Still curious?
            Reach out and we'll respond within a business day.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="layer-card p-2 sm:p-4">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="px-3">
                  <AccordionTrigger className="font-akshar text-base font-medium text-foreground hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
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
