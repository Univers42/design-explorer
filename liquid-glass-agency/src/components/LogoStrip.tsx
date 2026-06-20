import { CLIENTS } from "@/data"

export function LogoStrip() {
  const row = [...CLIENTS, ...CLIENTS]
  return (
    <section
      aria-label="Selected clients"
      className="relative border-y border-white/10 bg-[#070a14] py-8"
    >
      <div className="mx-auto mb-6 max-w-7xl px-4 text-center sm:px-6">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-white/45">
          Trusted by design-led teams worldwide
        </p>
      </div>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="marquee-track flex w-max items-center gap-16 px-8">
          {row.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="select-none font-heading text-3xl text-white/35 transition-colors hover:text-white/70"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
