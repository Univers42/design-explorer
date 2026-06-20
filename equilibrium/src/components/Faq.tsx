import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"

export default function Faq() {
  return (
    <section
      id="faq"
      className="border-t-[1.5px] border-ink bg-paper-2 py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <span className="label-mono">§ Questions</span>
          <h2 className="mt-3 font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
            Read before
            <br />
            you begin.
          </h2>
          <p className="mt-4 font-body text-pencil">
            Still curious? Write to the editors at{" "}
            <span className="font-mono text-ink underline decoration-stamp decoration-2 underline-offset-4">
              hello@equilibrium.paper
            </span>
          </p>
        </div>

        <div className="lg:col-span-8">
          <Accordion type="single" collapsible defaultValue="item-0">
            {FAQS.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
