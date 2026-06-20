const BRANDS = [
  "Northwind",
  "Lumen Studio",
  "Caldera",
  "Brightside",
  "Maple & Co",
  "Verda Health",
]

export function Logos() {
  return (
    <section className="px-4 py-10">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#8b94a3]">
        Trusted by client-first teams everywhere
      </p>
      <div className="mx-auto mt-6 flex max-w-[1000px] flex-wrap items-center justify-center gap-x-10 gap-y-4">
        {BRANDS.map((b) => (
          <span
            key={b}
            className="text-lg font-extrabold tracking-tight text-[#aab2c0] transition-colors duration-200 hover:text-[#5b6473]"
          >
            {b}
          </span>
        ))}
      </div>
    </section>
  )
}
