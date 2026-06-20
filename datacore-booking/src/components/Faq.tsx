import { faqs } from "@/data"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <span className="mono-label text-xs text-pink">// answers</span>
            <h2 className="mt-3 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
              Questions, boxed up
            </h2>
            <p className="mt-4 font-body text-lg text-muted-foreground">
              Everything you need to know before you move your bookings to
              Datacore. Still stuck? Drop us a line below.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center justify-center rounded-[14px] bg-secondary px-5 py-3 font-cabin text-sm font-semibold text-secondary-foreground transition-colors hover:bg-[#352a52] cursor-pointer"
            >
              Contact support
            </a>
          </div>

          <div className="bento p-3 sm:p-4">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((item, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-border px-3"
                >
                  <AccordionTrigger className="py-5 font-sans text-base font-semibold hover:no-underline sm:text-lg">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 font-body text-[15px] leading-relaxed text-muted-foreground">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  )
}
