import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const QA = [
  {
    q: "Is the 3D preview the actual hardware?",
    a: "Yes — the model you spin is a faithful representation of the RX-1 control unit, including sensor placement, port layout, and every available finish. What you preview is what we ship.",
  },
  {
    q: "Can it retrofit onto existing rolling stock?",
    a: "The RX-1 mounts to standard cab and undercarriage rails with no structural modification. Our team validates fit against your fleet specs during the configure step.",
  },
  {
    q: "How does it stay safe without the cloud?",
    a: "All safety-critical inference runs on-unit across triple-redundant channels certified to SIL-4. Connectivity is used only for telemetry and over-the-air updates, never for live control.",
  },
  {
    q: "What does deployment look like?",
    a: "After your request, you receive a tailored preview package within 24 hours, a pilot unit within six weeks, and full fleet rollout on a schedule built around your maintenance windows.",
  },
  {
    q: "Do finishes affect performance?",
    a: "No. The finish switcher is purely cosmetic — every variant shares the same internal hardware, thermal envelope, and sensor suite.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
      <div className="mb-12 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-hotspot">
          / Questions
        </span>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Everything, examined
        </h2>
      </div>

      <Accordion type="single" collapsible className="space-y-4">
        {QA.map((item, i) => (
          <AccordionItem key={i} value={`item-${i}`}>
            <AccordionTrigger>{item.q}</AccordionTrigger>
            <AccordionContent>{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
