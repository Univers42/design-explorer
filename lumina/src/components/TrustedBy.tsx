import { TRUSTED_BY } from "@/data"

export function TrustedBy() {
  const items = [...TRUSTED_BY, ...TRUSTED_BY]
  return (
    <section className="relative z-10 mx-auto w-full max-w-6xl px-4 py-10">
      <p className="mb-6 text-center text-xs uppercase tracking-[0.25em] text-white/45">
        Trusted by teams who turn signal into clarity
      </p>
      <div className="glass glass-sheen relative overflow-hidden rounded-2xl py-6">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#0a0f24] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#0a0f24] to-transparent" />
        <div className="flex w-max animate-marquee items-center gap-14 px-7">
          {items.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="whitespace-nowrap text-lg font-medium tracking-wide text-white/55"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
