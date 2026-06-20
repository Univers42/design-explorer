import { PixelSprite } from "./PixelSprite"

const STEPS = [
  {
    n: "01",
    title: "SPAWN",
    desc: "Drop us your brief. We map the world, palette and target resolution in a kickoff quest.",
    color: "text-magenta",
  },
  {
    n: "02",
    title: "FORGE",
    desc: "Pixels get placed by hand, frame by frame. You watch the sprites come alive in weekly builds.",
    color: "text-cyan",
  },
  {
    n: "03",
    title: "POLISH",
    desc: "Animation juice, chiptune scoring and screen-shake. We tune until it feels like an arcade.",
    color: "text-lime",
  },
  {
    n: "04",
    title: "SHIP",
    desc: "Spritesheets, source files and a playable web demo. You hit start, the world goes live.",
    color: "text-gold",
  },
]

export function World() {
  return (
    <section id="world" className="border-b-4 border-ink py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <span className="font-pixel text-[10px] uppercase text-gold">
            ▣ How the quest runs
          </span>
          <h2 className="mt-5 font-pixel text-2xl text-paper pix-text-shadow sm:text-3xl">
            BUILD YOUR <span className="text-gold">WORLD</span>
          </h2>
        </div>

        <div className="relative grid gap-6 md:grid-cols-4">
          {STEPS.map((s) => (
            <div
              key={s.n}
              className="border-4 border-ink bg-night p-6 pix-shadow"
            >
              <span className={"font-pixel text-3xl " + s.color}>{s.n}</span>
              <h3 className="mt-4 font-pixel text-xs uppercase text-paper">
                {s.title}
              </h3>
              <p className="mt-3 font-terminal text-xl leading-snug text-[#c9bdf0]">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-center gap-4 border-4 border-ink bg-night px-6 py-4 pix-shadow">
          <PixelSprite name="mushroom" size={4} title="power-up" />
          <p className="font-pixel text-[9px] uppercase leading-relaxed text-lime">
            Power-up: every project ships with a free palette &amp; tileset starter kit.
          </p>
        </div>
      </div>
    </section>
  )
}
