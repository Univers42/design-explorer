import { STATS } from "@/data"

export default function Stats() {
  return (
    <section className="border-b-[3px] border-ink bg-purple">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-0 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className={`border-ink p-7 text-ink sm:p-10 ${s.color} ${
              i !== STATS.length - 1 ? "border-r-[3px]" : ""
            } ${i < 2 ? "border-b-[3px] lg:border-b-0" : ""} ${
              i % 2 === 0 ? "" : "border-r-0 lg:border-r-[3px]"
            }`}
          >
            <div className="font-display text-[clamp(2.5rem,7vw,4rem)] leading-none">
              {s.value}
              <span className="text-pink">{s.suffix}</span>
            </div>
            <div className="mt-2 font-sans text-sm font-bold uppercase tracking-widest">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
