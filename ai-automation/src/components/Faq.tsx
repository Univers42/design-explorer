import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FadeUp } from "./FadeUp"
import { FAQS, CREW } from "@/data"

export function Faq() {
  return (
    <section id="crew" className="relative border-t border-[--color-line] py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        {/* crew */}
        <div>
          <FadeUp>
            <span className="mono-eyebrow">// crew</span>
          </FadeUp>
          <FadeUp delay={0.08}>
            <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.6rem)] font-bold tracking-[-0.02em] text-[--color-ink]">
              A small crew, plus a lot of agents
            </h2>
          </FadeUp>
          <FadeUp delay={0.14}>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[--color-muted]">
              We design, ship and tune your automations — the agents handle the
              volume.
            </p>
          </FadeUp>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {CREW.map((c, i) => (
              <FadeUp key={c.name} delay={0.05 + i * 0.06}>
                <div className="context-card flex items-center gap-3 p-4">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[--color-ai-soft] font-mono text-sm font-semibold text-[--color-ai-2]">
                    {c.name.split(" ").map((p) => p[0]).join("")}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-[--color-ink]">{c.name}</div>
                    <div className="text-xs text-[--color-muted]">{c.role}</div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>

        {/* faq */}
        <div>
          <FadeUp>
            <span className="mono-eyebrow">// frequently asked</span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="context-card mt-6 px-6 py-2">
              <Accordion type="single" collapsible className="w-full">
                {FAQS.map((item, i) => (
                  <AccordionItem
                    key={i}
                    value={`item-${i}`}
                    className="border-[--color-line]"
                  >
                    <AccordionTrigger className="py-5 text-base font-medium text-[--color-ink] hover:no-underline">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 text-sm leading-relaxed text-[--color-muted]">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
