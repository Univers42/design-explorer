import { PARTNERS } from "@/data"

export function Marquee() {
  const row = [...PARTNERS, ...PARTNERS]
  return (
    <section
      aria-label="Featured by"
      className="border-y border-sepia-deep/30 bg-cream-deep/60 py-5"
    >
      <div className="mb-3 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-ink-soft/70">
        — Developed in partnership with —
      </div>
      <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <div className="marquee-track flex shrink-0 items-center gap-12 pr-12">
          {row.map((p, i) => (
            <span
              key={`${p}-${i}`}
              className="whitespace-nowrap font-mono text-sm uppercase tracking-[0.16em] text-ink/55"
            >
              {p}
            </span>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="marquee-track flex shrink-0 items-center gap-12 pr-12"
        >
          {row.map((p, i) => (
            <span
              key={`b-${p}-${i}`}
              className="whitespace-nowrap font-mono text-sm uppercase tracking-[0.16em] text-ink/55"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
