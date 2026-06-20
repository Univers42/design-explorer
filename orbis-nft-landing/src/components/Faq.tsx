import { Reveal } from "./Reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqs } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-[1280px] px-4 py-20 lg:py-24">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <span className="font-mono text-[11px] font-600 uppercase tracking-[0.2em] text-brand">
              Briefing notes
            </span>
            <h2 className="mt-2 font-display text-[30px] font-700 tracking-tight text-ink sm:text-[40px]">
              Questions, answered at a glance.
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-ink-2">
              The five things every Orbis stakeholder asks before they sign.
              Need the detail view? Request treasury access in the panel below.
            </p>
            <div className="mt-6 rounded-xl border border-line bg-surface p-4 shadow-kpi">
              <div className="font-mono text-[12px] text-muted">Data freshness</div>
              <div className="mt-1 flex items-center gap-2 font-display text-lg font-700 text-ink">
                <span className="status-dot status-dot--pulse" style={{ background: "#16a34a", color: "#16a34a" }} />
                Updated every block
              </div>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.1}>
            <div className="rounded-[16px] border border-line bg-surface px-5 shadow-kpi sm:px-7">
              <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
                {faqs.map((f, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="border-line">
                    <AccordionTrigger className="py-5 text-left font-display text-[15px] font-700 text-ink hover:no-underline sm:text-base">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 text-[14px] leading-relaxed text-ink-2">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
