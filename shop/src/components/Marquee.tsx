import { Daisy } from "./Daisy"

const WORDS = [
  "Wild-grown",
  "Cold-distilled",
  "Plastic-free",
  "Small batch",
  "Carbon-neutral",
  "Hand-poured",
  "Seed-paper wrap",
  "Rewilded fields",
]

export function Marquee() {
  const run = [...WORDS, ...WORDS]
  return (
    <div className="overflow-hidden border-y border-forest/15 bg-forest py-4 text-petal">
      <div className="flex w-max animate-[marquee_28s_linear_infinite] items-center gap-8">
        {run.map((w, i) => (
          <span key={i} className="flex items-center gap-8 whitespace-nowrap">
            <span className="font-display text-lg italic">{w}</span>
            <Daisy className="h-6 w-6 opacity-90" heart="#f2c14e" petal="#fbfaf3" />
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </div>
  )
}
