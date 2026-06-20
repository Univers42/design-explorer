import { Reveal } from "@/components/Reveal"

const stats = [
  { value: "8×", label: "faster than typing a deck" },
  { value: "40+", label: "languages, hands-free" },
  { value: "98%", label: "transcription accuracy" },
  { value: "0", label: "keyboards required" },
]

export function Stats() {
  return (
    <section className="px-4 py-10">
      <Reveal className="mx-auto max-w-6xl">
        <div className="ambient-card grid grid-cols-2 gap-6 rounded-[2rem] px-6 py-10 md:grid-cols-4 md:px-10">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-4xl font-bold tracking-tightest text-gradient-voice md:text-5xl">
                {s.value}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
