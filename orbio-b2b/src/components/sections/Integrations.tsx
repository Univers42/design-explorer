import { Reveal } from "@/components/Reveal"
import { integrations } from "@/lib/data"

export function Integrations() {
  const doubled = [...integrations, ...integrations]
  return (
    <section className="border-t border-border bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Plays nicely with your favorite tools
          </h2>
          <p className="mt-3 text-muted-foreground">
            Native connectors, a full REST API and webhooks — plus Zapier for thousands more.
          </p>
        </Reveal>
      </div>

      <div className="marquee-mask relative mt-10 flex overflow-hidden">
        <div className="marquee-track flex shrink-0 items-center gap-3 pr-3" style={{ animation: "var(--animate-marquee)" }}>
          {doubled.map((name, i) => (
            <Chip key={`${name}-${i}`} name={name} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Chip({ name }: { name: string }) {
  return (
    <span className="flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground/70 shadow-sm">
      <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
      {name}
    </span>
  )
}
