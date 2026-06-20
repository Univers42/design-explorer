import { FAQS } from "@/data"
import { Reveal } from "./Reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <span className="bau-chip">Learn Hub</span>
          <h2 className="mt-4 text-[clamp(2.2rem,6vw,4rem)]">
            Questions,
            <br />
            <span className="text-bau-blue">answered.</span>
          </h2>
          <p className="mt-4 max-w-sm font-body text-bau-ink/75">
            Everything you need to know before you sync. Still curious? The team
            replies in minutes.
          </p>
          <div className="mt-6 hidden gap-3 lg:flex">
            <span className="size-10 rounded-full border-[3px] border-bau-ink bg-bau-red" />
            <span className="size-10 border-[3px] border-bau-ink bg-bau-yellow" />
            <span className="size-0 border-b-[40px] border-l-[20px] border-r-[20px] border-b-bau-blue border-l-transparent border-r-transparent" />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <Accordion type="single" collapsible defaultValue="item-0" className="flex flex-col gap-3">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="shadow-[5px_5px_0px_0px_#141414]"
              >
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
