const BRANDS = [
  "NordPay",
  "Lumen Bank",
  "Stride",
  "Cobalt",
  "Mercato",
  "Helios",
  "Vantage",
  "Quill",
]

export function TrustStrip() {
  return (
    <section className="border-y border-[rgba(0,4,31,0.07)] bg-white py-7">
      <p className="mb-5 text-center font-inter text-xs font-medium tracking-[0.2em] text-[#6b6f7d] uppercase">
        Trusted by fast-moving finance teams
      </p>
      <div className="marquee-host relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="marquee-track flex w-max gap-12">
          {[...BRANDS, ...BRANDS].map((b, i) => (
            <span
              key={i}
              className="font-manrope text-xl font-semibold text-[#00041f]/40 transition-colors duration-150 hover:text-[#00041f]"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
