const WORDS = [
  "INVOICES",
  "RECURRING",
  "PAY LINKS",
  "135 CURRENCIES",
  "SOC 2",
  "DUNNING",
  "MRR",
  "TAX + VAT",
]

export function Marquee() {
  const line = [...WORDS, ...WORDS]
  return (
    <div className="overflow-hidden border-y-[1.5px] border-ink bg-ink py-4">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {line.map((w, i) => (
          <span
            key={i}
            className="flex items-center"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="px-6 text-2xl font-extrabold tracking-mega text-paper sm:text-3xl">
              {w}
            </span>
            <span className="text-vermillion">●</span>
          </span>
        ))}
      </div>
    </div>
  )
}
