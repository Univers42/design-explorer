import { ArrowUpRight } from "lucide-react"
import { journal, faqs } from "@/data"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FadeUp } from "./FadeUp"

export function Journal() {
  return (
    <section id="journal" className="relative overflow-hidden py-28">
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2">
          {/* Journal column */}
          <div>
            <FadeUp>
              <p className="mb-3 text-sm tracking-[0.2em] text-aurora-amber uppercase">
                Journal
              </p>
              <h2 className="text-balance text-4xl leading-[1.05] sm:text-5xl">
                Notes from the{" "}
                <span className="aurora-text">quiet hours.</span>
              </h2>
            </FadeUp>

            <div className="mt-8 space-y-3">
              {journal.map((j, i) => (
                <FadeUp key={j.title} delay={i * 0.06}>
                  <a
                    href="#journal"
                    className="aurora-card group flex items-center justify-between gap-4 p-5"
                  >
                    <div>
                      <span className="text-xs tracking-wide text-aurora-cyan uppercase">
                        {j.tag} · {j.date}
                      </span>
                      <p className="mt-1 font-display text-2xl">{j.title}</p>
                    </div>
                    <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </a>
                </FadeUp>
              ))}
            </div>
          </div>

          {/* FAQ column */}
          <div id="faq">
            <FadeUp>
              <p className="mb-3 text-sm tracking-[0.2em] text-aurora-magenta uppercase">
                Questions
              </p>
              <h2 className="text-balance text-4xl leading-[1.05] sm:text-5xl">
                Before you <span className="aurora-text">begin.</span>
              </h2>
            </FadeUp>

            <FadeUp delay={0.08}>
              <div className="liquid-glass mt-8 rounded-3xl px-6">
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((f, i) => (
                    <AccordionItem
                      key={i}
                      value={`item-${i}`}
                      className="border-border"
                    >
                      <AccordionTrigger className="py-5 text-base text-foreground hover:no-underline">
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
          </div>
        </div>
      </div>
    </section>
  )
}
