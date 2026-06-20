import { partners } from "@/data"

export function Marquee() {
  const row = [...partners, ...partners]
  return (
    <section className="border-y border-border bg-card py-8">
      <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        Trusted by leading energy teams
      </p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-scroll items-center gap-14">
          {row.map((p, i) => (
            <span
              key={i}
              className="text-xl font-semibold tracking-tight-custom text-foreground/35"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
