import { STATS } from "@/data"

export function Stats() {
  return (
    <section className="border-b-4 border-ink bg-night">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-ink lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className="bg-night px-6 py-8 text-center"
            style={{
              boxShadow: "inset 0 0 0 0 transparent",
            }}
          >
            <div
              className={
                "font-pixel text-2xl sm:text-3xl " +
                (i % 4 === 0
                  ? "text-magenta"
                  : i % 4 === 1
                    ? "text-cyan"
                    : i % 4 === 2
                      ? "text-gold"
                      : "text-lime")
              }
            >
              {s.value}
            </div>
            <div className="mt-3 font-pixel text-[8px] uppercase tracking-wide text-[#9a8fc0]">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
