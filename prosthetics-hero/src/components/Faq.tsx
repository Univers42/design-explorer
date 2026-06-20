import { FAQS } from "@/data"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function Faq() {
  return (
    <section id="faq" className="border-b py-10">
      <div className="mx-auto grid max-w-[1320px] grid-cols-12 gap-2 px-3 sm:px-4">
        <div className="col-span-12 lg:col-span-4">
          <div className="font-mono text-[10.5px] uppercase tracking-wider text-primary">Help / FAQ</div>
          <h2 className="mt-1 text-[1.5rem] font-semibold tracking-tight">Questions, answered</h2>
          <p className="mt-2 text-[12.5px] text-muted-foreground">
            Still unsure? Our team replies within one business day. Book a free fitting and we will walk you through everything.
          </p>
          <div className="panel mt-4 p-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9.5px] uppercase tracking-wider text-muted-foreground">support uptime</span>
              <span className="status-dot animate-pulse-dot" style={{ background: "var(--green)" }} />
            </div>
            <div className="num mt-1 text-[22px] font-semibold tabular-nums text-green">99.98%</div>
            <div className="text-[10px] text-muted-foreground">avg response · 4m 12s</div>
          </div>
        </div>

        <div className="panel col-span-12 lg:col-span-8">
          <div className="panel-head">
            <span>Knowledge base · top entries</span>
            <span className="num text-[10px] tabular-nums">{FAQS.length} articles</span>
          </div>
          <div className="px-3.5">
            <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
              {FAQS.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="cursor-pointer text-[14px]">
                    <span className="flex items-center gap-2">
                      <span className="num text-[11px] text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                      {f.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-[12.5px] leading-relaxed text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  )
}
