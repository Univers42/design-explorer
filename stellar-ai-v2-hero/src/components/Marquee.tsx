import { PARTNERS } from "@/data"

export function Marquee() {
  const row = [...PARTNERS, ...PARTNERS]
  return (
    <section
      aria-label="Trusted by"
      className="overflow-hidden border-y-[3px] border-bau-ink bg-bau-ink py-4"
    >
      <div className="flex w-max anim-marquee items-center gap-12 pr-12">
        {row.map((p, i) => (
          <span
            key={i}
            className="flex items-center gap-12 font-display text-2xl font-extrabold uppercase tracking-tight text-bau-paper sm:text-3xl"
          >
            {p}
            <span className="inline-block size-3 rotate-45 bg-bau-yellow" />
          </span>
        ))}
      </div>
    </section>
  )
}
