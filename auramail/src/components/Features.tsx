import { Reveal } from "./Reveal"
import { FEATURES } from "@/data"

const toneBg: Record<string, string> = {
  yellow: "bg-[var(--accent-yellow)] text-black",
  blue: "bg-[var(--accent-blue)] text-white",
  red: "bg-[var(--accent-red)] text-white",
  green: "bg-[var(--accent-green)] text-black",
  pink: "bg-[var(--accent-pink)] text-black",
  paper: "bg-white text-black",
}

export function Features() {
  return (
    <section id="features" className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
      <Reveal className="mb-12 max-w-3xl">
        <span className="inline-block border-[3px] border-black bg-black px-3 py-1 font-mono text-xs font-bold uppercase tracking-tight text-[var(--accent-yellow)]">
          // What it does
        </span>
        <h2 className="mt-5 font-display text-[clamp(2rem,6vw,4rem)] font-bold uppercase leading-[0.9] tracking-brutal">
          SIX BLUNT
          <br />
          <span className="bg-[var(--accent-yellow)] px-2">SUPERPOWERS.</span>
        </h2>
        <p className="mt-5 max-w-xl font-mono text-base text-[var(--muted-foreground)]">
          No feature bloat. Every one of these earns its keep by giving you back
          minutes — and your attention.
        </p>
      </Reveal>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => {
          const Icon = f.icon
          return (
            <Reveal key={f.no} delay={i * 0.05}>
              <article
                className={`lift-brut h-full border-[3px] border-black p-6 shadow-brut-sm ${toneBg[f.tone]}`}
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center border-[3px] border-black bg-white text-black">
                    <Icon className="size-6 stroke-[2.5]" />
                  </span>
                  <span className="font-display text-4xl font-bold leading-none tracking-brutal opacity-30">
                    {f.no}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-brutal">
                  {f.title}
                </h3>
                <p className="mt-3 font-mono text-sm leading-relaxed">{f.body}</p>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
