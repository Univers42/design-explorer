import { FAQS } from "@/data"
import { FadeUp } from "@/components/FadeUp"
import { Corners, Eyebrow } from "@/components/HudBits"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function Faq() {
  return (
    <section id="faq" className="relative py-24">
      <div className="mx-auto grid max-w-5xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <FadeUp>
          <Eyebrow>QUERY LOG · KNOWLEDGE BASE</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Frequently
            <br />
            <span className="text-cyan text-glow">interrogated</span>
          </h2>
          <p className="mt-4 font-mono text-sm leading-relaxed text-muted">
            Six common queries on resolution, reproducibility, API access and
            provenance — pulled straight from the ops log.
          </p>
          <div className="mt-6 hud-panel chamfer-sm relative p-4 font-mono text-[0.7rem] text-faint">
            <Corners />
            <span className="text-cyan">$</span> nova status --verbose
            <br />
            <span className="text-lime">✓</span> all subsystems nominal
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="hud-panel chamfer relative px-6 py-2">
            <Corners />
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`q-${i}`}
                  className="border-b border-cyan/12"
                >
                  <AccordionTrigger className="py-5 font-mono text-sm font-semibold text-ink hover:no-underline hover:text-cyan [&[data-state=open]]:text-cyan">
                    <span className="flex items-start gap-3 text-left">
                      <span className="font-mono text-[0.65rem] text-cyan/60">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {f.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 pl-8 font-mono text-[0.78rem] leading-relaxed text-muted">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
