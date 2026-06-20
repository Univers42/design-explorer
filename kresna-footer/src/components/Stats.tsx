import { Reveal } from "@/components/Reveal"

const stats = [
  { v: "38%", l: "higher reply rates", c: "bg-pop-yellow" },
  { v: "11hrs", l: "saved per rep / week", c: "bg-pop-cyan" },
  { v: "2.4x", l: "more meetings booked", c: "bg-pop-pink" },
  { v: "94%", l: "forecast accuracy", c: "bg-pop-lilac" },
]

export function Stats() {
  return (
    <section className="px-3 py-16 sm:px-5">
      <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.l} delay={i * 0.05}>
            <div className={`border-[3px] border-ink ${s.c} p-6 text-center shadow-[6px_6px_0_0_#0e1014]`}>
              <div className="text-5xl font-700 tracking-tight">{s.v}</div>
              <div className="mono mt-2 text-xs font-700 uppercase tracking-wide">{s.l}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
