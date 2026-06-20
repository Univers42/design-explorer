import { FadeUp } from "@/components/FadeUp"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    q: "What exactly is Asme?",
    a: "Asme is a discovery platform and newsletter for curious people. It blends a curated feed, deep collections and quiet alerts into one calm, luminous surface.",
  },
  {
    q: "Is there really a free plan?",
    a: "Yes. The Curious plan is free forever and includes the daily curated feed, five collections and full web access — no card required.",
  },
  {
    q: "How does the curation work?",
    a: "A blend of human editors and semantic models surfaces high-signal stories across the topics you follow, then tunes itself to what you actually read.",
  },
  {
    q: "Will you spam my inbox?",
    a: "Never. Notifications are gentle and batched. We only reach out when something genuinely matters to you.",
  },
  {
    q: "Can my team use it together?",
    a: "Absolutely. The Studio plan adds shared collections, API access and custom aurora themes for teams of the curious.",
  },
]

export function About() {
  return (
    <section
      id="about"
      className="relative mx-auto max-w-3xl px-6 py-28 md:py-36"
    >
      <FadeUp className="text-center">
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora-green">
          About &amp; FAQ
        </span>
        <h2 className="font-display mt-4 text-4xl leading-tight md:text-5xl">
          The story behind the <span className="text-aurora italic">glow</span>
        </h2>
        <p className="mt-4 text-base text-muted-foreground">
          We built Asme for people who never stopped asking why. Everything we
          ship is in service of calmer, deeper, more joyful discovery.
        </p>
      </FadeUp>

      <FadeUp delay={0.1} className="mt-12">
        <div className="liquid-glass rounded-3xl px-6 py-2 md:px-8">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="border-white/10"
              >
                <AccordionTrigger className="cursor-pointer py-5 text-base text-white hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </FadeUp>
    </section>
  )
}
