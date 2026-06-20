import { partners } from "@/data"

export function Marquee() {
  const row = [...partners, ...partners]
  return (
    <section
      id="resources"
      aria-label="Trusted by"
      className="relative border-y border-[rgba(255,113,206,0.18)] bg-[#0a0014] py-7"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#0a0014] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0a0014] to-transparent" />
      <div className="marquee-track gap-12">
        {row.map((p, i) => (
          <span
            key={`${p}-${i}`}
            className="font-display text-[15px] font-semibold tracking-[0.22em] text-white/45 transition-colors hover:text-[var(--color-vapor-cyan)]"
          >
            {p}
          </span>
        ))}
      </div>
    </section>
  )
}
