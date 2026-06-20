import { trustLogos } from "@/data"

export function TrustBar() {
  const row = [...trustLogos, ...trustLogos]
  return (
    <section
      aria-label="Trusted by"
      className="border-y border-foreground/10 bg-card/60 py-6"
    >
      <div className="shell">
        <p className="mb-4 text-center eyebrow text-muted-foreground">
          Trusted by growth teams at
        </p>
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max animate-[marquee_28s_linear_infinite] items-center gap-12 pr-12">
            {row.map((name, i) => (
              <span
                key={i}
                className="font-grotesk text-lg font-semibold whitespace-nowrap text-foreground/45 transition-colors hover:text-foreground"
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
