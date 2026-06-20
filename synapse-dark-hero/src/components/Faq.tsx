import { FadeUp } from "./FadeUp"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion"
import { faqs } from "@/data"

export function Faq() {
  return (
    <section id="cases" className="relative overflow-hidden py-24 sm:py-28">
      <div className="mx-auto max-w-3xl px-4">
        <FadeUp className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-vapor-cyan neon-cyan">
            // FAQ
          </p>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Signal, <span className="neon-pink">decoded</span>
          </h2>
        </FadeUp>

        <FadeUp className="mt-12">
          <Accordion type="single" collapsible className="vapor-card rounded-2xl px-6">
            {faqs.map((f) => (
              <AccordionItem
                key={f.q}
                value={f.q}
                className="border-b border-vapor-purple/20 last:border-b-0"
              >
                <AccordionTrigger className="cursor-pointer py-5 font-display text-base font-semibold text-white hover:no-underline data-[state=open]:text-vapor-cyan">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[15px] leading-relaxed text-[#c8badf]">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeUp>
      </div>
    </section>
  )
}
