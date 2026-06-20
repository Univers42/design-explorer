import { LOGOS } from "@/data"

export function LogoMarquee() {
  const row = [...LOGOS, ...LOGOS]
  return (
    <section className="border-y border-border bg-card/60 py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-center font-mono text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground">
          Trusted by product teams shipping on the VK-01 engine
        </p>
        <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max animate-[marquee_32s_linear_infinite] items-center gap-12">
            {row.map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="font-display text-xl font-bold tracking-tight text-muted-foreground/70 whitespace-nowrap"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
