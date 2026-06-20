import { Check, Leaf } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { FAQS, PILLARS, PLANS, PROJECTS, VITALS } from "@/data"

const MARQUEE = [
  "LIVING FAÇADES",
  "BIOPHILIC DESIGN",
  "REWILDED BLOCKS",
  "ZERO-CARBON CANOPY",
  "PASSIVE COOLING",
  "URBAN BIODIVERSITY",
]

export function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-hairline bg-black py-5">
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {[...MARQUEE, ...MARQUEE].map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-10 text-2xl font-extrabold uppercase tracking-tight text-fg/70"
          >
            {t}
            <Leaf className="size-4 text-neon" />
          </span>
        ))}
      </div>
    </div>
  )
}

export function Manifesto() {
  return (
    <section id="manifesto" className="relative px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-5xl text-center">
        <Reveal>
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.4em] text-neon">
            The manifesto
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-serif text-3xl leading-tight text-fg sm:text-5xl md:text-6xl">
            We don't build over nature.{" "}
            <span className="italic neon-grad glow-soft">
              We grow it back through the city.
            </span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-fg-dim">
            Urban Jungle is a living-systems studio. We retrofit towers, plazas
            and forgotten blocks into breathing ecosystems — designed in the
            dark so the green glows brighter.
          </p>
        </Reveal>
      </div>

      <div className="mx-auto mt-20 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PILLARS.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.06}>
            <article className="ink-panel group h-full rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-neon/40">
              <span className="mb-5 inline-grid size-12 place-items-center rounded-xl border border-hairline bg-black text-neon transition-all group-hover:glow-box">
                <p.icon className="size-6" />
              </span>
              <h3 className="text-xl font-bold text-fg">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-dim">{p.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Projects() {
  return (
    <section id="projects" className="relative px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.4em] text-neon">
                The field guide
              </p>
              <h2 className="max-w-2xl font-serif text-3xl leading-tight text-fg sm:text-5xl">
                Three blocks we taught to breathe.
              </h2>
            </div>
            <p className="max-w-xs text-sm text-fg-dim">
              A living portfolio of retrofits and new builds across three
              continents — each measured, monitored and still growing.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-hairline">
                <div
                  className={cn(
                    "relative flex aspect-[4/5] flex-col justify-end bg-gradient-to-br p-7",
                    p.grad
                  )}
                >
                  <div className="grid-veil absolute inset-0 opacity-60" />
                  <div
                    className="canopy absolute -right-10 -top-10 h-44 w-44 opacity-40 transition-opacity duration-500 group-hover:opacity-70"
                    style={{
                      background: `radial-gradient(circle, ${p.glow}, transparent 65%)`,
                    }}
                  />
                  <div className="relative">
                    <span className="inline-flex items-center rounded-full border border-hairline bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-neon backdrop-blur">
                      {p.tag}
                    </span>
                    <h3 className="mt-4 text-2xl font-extrabold text-fg">
                      {p.name}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.2em] text-fg-faint">
                      {p.place}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-fg-dim">
                      {p.blurb}
                    </p>
                    <p
                      className="mt-5 text-lg font-bold glow-soft"
                      style={{ color: p.glow }}
                    >
                      {p.stat}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Vitals() {
  return (
    <section id="vitals" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="ink-panel grid gap-px overflow-hidden rounded-3xl sm:grid-cols-2 lg:grid-cols-4">
          {VITALS.map((v, i) => (
            <Reveal key={v.label} delay={i * 0.06}>
              <div className="flex h-full flex-col items-center justify-center gap-2 bg-black/40 px-6 py-12 text-center">
                <span className="font-dirtyline text-5xl text-neon glow-text sm:text-6xl">
                  {v.value}
                </span>
                <span className="text-xs uppercase tracking-[0.22em] text-fg-dim">
                  {v.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Plans() {
  return (
    <section id="plans" className="relative px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.4em] text-neon">
              Ways to grow
            </p>
            <h2 className="font-serif text-3xl leading-tight text-fg sm:text-5xl">
              From a single wall to a whole rewilded district.
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.08}>
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-3xl p-8 transition-all duration-300",
                  plan.featured
                    ? "glow-box border border-neon/50 bg-panel-2"
                    : "ink-panel hover:-translate-y-1 hover:border-neon/40"
                )}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-neon px-4 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#00120a]">
                    Most chosen
                  </span>
                )}
                <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-fg-dim">
                  {plan.name}
                </h3>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-fg">
                    {plan.price}
                  </span>
                  <span className="text-sm text-fg-faint">{plan.cadence}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-fg-dim">
                  {plan.blurb}
                </p>
                <ul className="mt-6 flex flex-1 flex-col gap-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-fg">
                      <Check className="mt-0.5 size-4 shrink-0 text-neon" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  className={cn(
                    "mt-8 w-full cursor-pointer rounded-full font-bold",
                    plan.featured
                      ? "bg-neon text-[#00120a] hover:bg-neon-2"
                      : "border border-hairline bg-black text-fg hover:border-neon/60 hover:text-neon"
                  )}
                >
                  <a href="#contact">Choose {plan.name}</a>
                </Button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  return (
    <section id="faq" className="relative px-6 py-28 sm:py-36">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.4em] text-neon">
              Field notes
            </p>
            <h2 className="font-serif text-3xl leading-tight text-fg sm:text-5xl">
              Questions from the ground.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-fg-dim">
              Everything you need to know before you turn a building into a
              breathing thing. Still curious? The studio is one message away.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="ink-panel rounded-3xl px-6"
          >
            {FAQS.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="border-hairline"
              >
                <AccordionTrigger className="cursor-pointer py-5 text-base font-semibold text-fg hover:no-underline hover:text-neon">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-fg-dim">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
