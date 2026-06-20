import { FAQS } from "@/data"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "./ui/accordion"

export function Faq() {
  return (
    <section id="faq" className="border-b-4 border-ink py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <span className="font-pixel text-[10px] uppercase text-cyan">
            ▣ Help menu
          </span>
          <h2 className="mt-5 font-pixel text-2xl text-paper pix-text-shadow sm:text-3xl">
            <span className="text-cyan">FAQ</span> ZONE
          </h2>
        </div>

        <Accordion type="single" collapsible className="flex flex-col gap-4">
          {FAQS.map((f, i) => (
            <AccordionItem key={i} value={"item-" + i}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
