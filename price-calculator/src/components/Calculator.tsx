import { useMemo, useState } from "react"
import { Check } from "lucide-react"
import { motion } from "motion/react"
import { Slider } from "@/components/ui/slider"
import {
  calculateAgencyCost,
  calculateFreelancerCost,
  calculatePrice,
  money,
  type CalcState,
  type ServiceType,
  type Timeline,
} from "@/data"
import { cn } from "@/lib/utils"

const services: { id: ServiceType; label: string; note: string }[] = [
  { id: "design", label: "Only Design", note: "Figma + system" },
  { id: "development", label: "Only Development", note: "Build from spec" },
  { id: "both", label: "Design + Development", note: "End to end" },
]

const timelines: { id: Timeline; label: string; price: string }[] = [
  { id: "rush", label: "Within 7 Days", price: "+$100 / page" },
  { id: "fast", label: "Within 14 Days", price: "+$25 / page" },
  { id: "regular", label: "Regular Speed", price: "No extra cost" },
]

/* ---- square Swiss radio ---- */
function Radio({
  active,
  label,
  note,
  price,
  onClick,
}: {
  active: boolean
  label: string
  note?: string
  price?: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "group flex w-full cursor-pointer items-center justify-between gap-4 border px-5 py-4 text-left transition-colors",
        active
          ? "border-ink bg-ink text-paper"
          : "border-line-soft bg-paper hover:border-ink"
      )}
    >
      <span className="flex items-center gap-4">
        <span
          className={cn(
            "grid h-5 w-5 place-items-center border-2 transition-colors",
            active ? "border-accent" : "border-ink/40 group-hover:border-ink"
          )}
        >
          {active && <span className="h-2 w-2 bg-accent" />}
        </span>
        <span>
          <span className="block text-base font-medium tracking-tight">{label}</span>
          {note && (
            <span
              className={cn(
                "block text-xs",
                active ? "text-paper/60" : "text-muted"
              )}
            >
              {note}
            </span>
          )}
        </span>
      </span>
      {price && (
        <span
          className={cn(
            "tnum shrink-0 font-mono text-xs",
            active ? "text-accent" : "text-muted"
          )}
        >
          {price}
        </span>
      )}
    </button>
  )
}

/* ---- square Swiss checkbox ---- */
function CheckRow({
  checked,
  label,
  price,
  onClick,
}: {
  checked: boolean
  label: string
  price: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      role="checkbox"
      aria-checked={checked}
      className="group flex w-full cursor-pointer items-center justify-between gap-4 py-1 text-left"
    >
      <span className="flex items-center gap-4">
        <span
          className={cn(
            "grid h-5 w-5 place-items-center border-2 transition-colors",
            checked
              ? "border-accent bg-accent text-accent-ink"
              : "border-ink/40 group-hover:border-ink"
          )}
        >
          {checked && <Check className="size-3.5" strokeWidth={3} />}
        </span>
        <span className="text-base tracking-tight">{label}</span>
      </span>
      <span className="tnum shrink-0 font-mono text-xs text-accent">{price}</span>
    </button>
  )
}

function Section({
  index,
  title,
  children,
  trailing,
}: {
  index: string
  title: string
  trailing?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="border-t border-line-soft py-7 first:border-t-0 first:pt-0">
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <h3 className="flex items-baseline gap-3 text-lg font-medium tracking-tight">
          <span className="kicker text-accent">{index}</span>
          {title}
        </h3>
        {trailing}
      </div>
      {children}
    </div>
  )
}

export function Calculator() {
  const [state, setState] = useState<CalcState>({
    serviceType: "both",
    pages: 5,
    needContent: false,
    needSEO: false,
    timeline: "regular",
  })

  const price = useMemo(() => calculatePrice(state), [state])
  const agency = useMemo(() => calculateAgencyCost(state), [state])
  const freelancer = useMemo(() => calculateFreelancerCost(state), [state])
  const saved = Math.max(0, freelancer - price)

  return (
    <section id="calculator" className="border-b border-line bg-paper">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        {/* header */}
        <div className="grid grid-cols-12 gap-x-4 border-b border-line-soft py-10 md:py-14">
          <div className="col-span-12 lg:col-span-3">
            <span className="kicker">Estimation engine</span>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <h2 className="max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">
              Get a premium website
              <br />
              within your <span className="text-accent">budget.</span>
            </h2>
          </div>
        </div>

        {/* calculator grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* LEFT — form */}
          <div className="border-line-soft p-1 py-9 lg:border-r lg:py-12 lg:pr-12">
            <Section index="01" title="What kind of service do you need?">
              <div className="grid gap-2">
                {services.map((s) => (
                  <Radio
                    key={s.id}
                    active={state.serviceType === s.id}
                    label={s.label}
                    note={s.note}
                    onClick={() =>
                      setState((p) => ({ ...p, serviceType: s.id }))
                    }
                  />
                ))}
              </div>
            </Section>

            <Section
              index="02"
              title="Number of pages"
              trailing={
                <span className="tnum text-2xl font-bold text-accent">
                  {state.pages}
                </span>
              }
            >
              <Slider
                value={[state.pages]}
                min={1}
                max={30}
                step={1}
                onValueChange={(v) =>
                  setState((p) => ({ ...p, pages: v[0] }))
                }
                aria-label="Number of pages"
              />
              <div className="mt-3 flex justify-between font-mono text-xs text-muted">
                <span>1</span>
                <span>30</span>
              </div>
            </Section>

            <Section index="03" title="Add-ons">
              <div className="grid gap-4">
                <CheckRow
                  checked={state.needContent}
                  label="I'll need help with content"
                  price="+$50 / page"
                  onClick={() =>
                    setState((p) => ({ ...p, needContent: !p.needContent }))
                  }
                />
                <CheckRow
                  checked={state.needSEO}
                  label="Optimise my website for SEO"
                  price="+$50 / page"
                  onClick={() =>
                    setState((p) => ({ ...p, needSEO: !p.needSEO }))
                  }
                />
              </div>
            </Section>

            <Section index="04" title="How fast do you need this?">
              <div className="grid gap-2">
                {timelines.map((t) => (
                  <Radio
                    key={t.id}
                    active={state.timeline === t.id}
                    label={t.label}
                    price={t.price}
                    onClick={() =>
                      setState((p) => ({ ...p, timeline: t.id }))
                    }
                  />
                ))}
              </div>
            </Section>
          </div>

          {/* RIGHT — estimation */}
          <div className="flex flex-col py-9 lg:py-12 lg:pl-12">
            <div className="mb-7">
              <span className="kicker">Estimated cost</span>
              <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
                The same scope, priced three ways. The figure on the accent block
                is the price you actually pay — locked at submit.
              </p>
            </div>

            <div className="flex flex-1 flex-col gap-px bg-line-soft">
              {/* Agency */}
              <div className="bg-paper-2 p-6">
                <div className="kicker mb-3">Typical agency, minimum</div>
                <div className="tnum text-4xl font-bold tracking-tight md:text-5xl">
                  {money(agency)}
                </div>
                <p className="mt-2 text-sm text-muted">
                  + too much extra time &amp; additional cost
                </p>
              </div>

              {/* Freelancer */}
              <div className="bg-paper-2 p-6">
                <div className="kicker mb-3">Regular freelancer, minimum</div>
                <div className="tnum text-4xl font-bold tracking-tight md:text-5xl">
                  {money(freelancer)}
                </div>
                <p className="mt-2 text-sm text-muted">
                  + too much headache &amp; back-and-forth
                </p>
              </div>

              {/* Your price — the single accent block */}
              <motion.div
                key={price}
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="relative bg-accent p-6 text-accent-ink md:p-8"
              >
                <div className="kicker text-accent-ink/70">With GRID Studio</div>
                <div className="tnum mt-3 text-5xl font-bold tracking-[-0.04em] md:text-6xl">
                  {money(price)}
                </div>
                <p className="mt-3 text-sm text-accent-ink/90">
                  Save your money, time &amp; headache.
                </p>
                {saved > 0 && (
                  <div className="mt-5 inline-flex items-center gap-2 border border-accent-ink/40 px-3 py-1.5 font-mono text-xs">
                    ≈ {money(saved)} saved vs. freelancer
                  </div>
                )}
              </motion.div>
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }}
              className="mt-px flex h-14 cursor-pointer items-center justify-center bg-ink font-medium text-paper transition-colors hover:bg-ink/85"
            >
              Lock this estimate →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
