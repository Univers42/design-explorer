const NAMES = [
  "Northwind",
  "Lumen",
  "Cascade",
  "Vertex",
  "Forma",
  "Halo",
  "Atlas",
  "Drift",
]

export function LogoStrip() {
  const row = [...NAMES, ...NAMES]
  return (
    <section className="relative border-y border-white/5 bg-[#070a12] py-8">
      <div className="mx-auto mb-5 max-w-7xl px-4 text-center sm:px-6">
        <p className="text-xs uppercase tracking-[0.25em] text-white/35">
          Teams moving faster on Slate
        </p>
      </div>
      <div className="marquee-mask relative overflow-hidden">
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#070a12] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#070a12] to-transparent" />
        <div className="marquee-track gap-12 px-6">
          {row.map((n, i) => (
            <span
              key={i}
              className="whitespace-nowrap text-xl font-light tracking-tight text-white/40 transition-colors hover:text-white/80"
            >
              {n}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
