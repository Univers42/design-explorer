const partners = [
  "Visa",
  "Mastercard",
  "SWIFT",
  "SEPA",
  "Plaid",
  "Wise",
  "Stripe",
  "ACH",
]

export function Marquee() {
  return (
    <section className="border-y border-border bg-neutral-50/60 py-8">
      <div className="mx-auto max-w-[1100px] px-5">
        <p className="mb-6 text-center text-xs font-medium uppercase tracking-[0.18em] text-neutral-400">
          Trusted rails &amp; partners worldwide
        </p>
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max animate-scroll items-center gap-12">
            {[...partners, ...partners].map((p, i) => (
              <span
                key={i}
                className="shrink-0 text-xl font-bold tracking-tight text-neutral-400"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
