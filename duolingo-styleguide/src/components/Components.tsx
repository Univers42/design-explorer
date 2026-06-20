import { SectionLabel } from "@/components/SectionLabel"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { COMPONENT_SPECS } from "@/data"
import { Zigzag } from "@/components/Shapes"

export function Components() {
  return (
    <section
      id="components"
      className="relative overflow-hidden border-b-[4px] border-ink bg-white py-20"
    >
      <Zigzag className="absolute right-[6%] top-[12%] hidden md:block" color="#ff2d95" size={120} />
      <div className="relative mx-auto max-w-[820px] px-4 sm:px-6">
        <SectionLabel chip="05 · Specs">components</SectionLabel>
        <p className="mb-10 max-w-xl text-lg font-semibold text-muted-foreground">
          The rules that hold the system together — spacing, shadows, radius and motion.
        </p>

        <Accordion type="single" collapsible defaultValue="item-0">
          {COMPONENT_SPECS.map((item, i) => (
            <AccordionItem key={item.q} value={`item-${i}`}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
