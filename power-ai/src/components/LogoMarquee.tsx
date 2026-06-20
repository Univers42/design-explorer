import { TRUST_LOGOS } from "@/data"

export function LogoMarquee() {
  const row = [...TRUST_LOGOS, ...TRUST_LOGOS]
  return (
    <section className="border-y border-border bg-card py-8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Trusted by fast-moving teams at
        </p>
        <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
          <div className="flex w-max animate-scroll items-center gap-12">
            {row.map((name, i) => (
              <span
                key={i}
                className="whitespace-nowrap text-xl font-extrabold tracking-tight text-foreground/35"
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
