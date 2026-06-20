import { clients } from "@/data"

export function Marquee() {
  const row = [...clients, ...clients]
  return (
    <section className="border-y border-white/10 bg-[#08041a] py-6">
      <div className="flex items-center gap-3 overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center gap-12 whitespace-nowrap pr-12">
          {row.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="flex items-center gap-12 font-display text-lg font-medium tracking-tight text-foreground/45"
            >
              {name}
              <span className="text-magenta/60" aria-hidden>
                ✳︎
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
