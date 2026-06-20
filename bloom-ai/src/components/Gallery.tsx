import { Reveal } from "./Reveal"

/** Pure-CSS clay "blooms" — no external images. Each card is a puffy
 *  pastel arrangement built from layered gradient petals. */
const ITEMS = [
  { title: "Sunset Ranunculus", tag: "Arrangement", grad: "clay-peach", petals: ["#fdbcb4", "#f472b6", "#ffe08a"] },
  { title: "Desk Jungle", tag: "3D Structure", grad: "clay-mint", petals: ["#b9f3d6", "#a5d8ff", "#7c3aed"] },
  { title: "Lilac Cascade", tag: "Living Wall", grad: "clay-lilac", petals: ["#e6defb", "#a78bfa", "#f472b6"] },
  { title: "Citrus Bloom", tag: "Arrangement", grad: "clay-lemon", petals: ["#ffe08a", "#fdbcb4", "#b9f3d6"] },
  { title: "Tidal Pothos", tag: "Hanging", grad: "clay-sky", petals: ["#a5d8ff", "#b9f3d6", "#7c3aed"] },
  { title: "Berry Posy", tag: "Bouquet", grad: "clay-bubble", petals: ["#f472b6", "#db2777", "#ffe08a"] },
]

function ClayBloom({ petals }: { petals: string[] }) {
  return (
    <div className="relative mx-auto size-28">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
        <span
          key={deg}
          className="absolute left-1/2 top-1/2 h-12 w-7 -translate-x-1/2 -translate-y-full rounded-full"
          style={{
            background: `linear-gradient(180deg, ${petals[i % petals.length]}, ${
              petals[(i + 1) % petals.length]
            })`,
            transformOrigin: "50% 100%",
            transform: `rotate(${deg}deg)`,
            boxShadow:
              "inset 2px 2px 4px rgba(255,255,255,0.7), inset -2px -3px 6px rgba(124,58,237,0.18)",
          }}
        />
      ))}
      <span
        className="absolute left-1/2 top-1/2 size-10 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: "radial-gradient(circle at 35% 30%, #fff6da, #fdbcb4)",
          boxShadow:
            "inset 2px 2px 5px rgba(255,255,255,0.9), inset -3px -4px 8px rgba(219,39,119,0.25)",
        }}
      />
    </div>
  )
}

export function Gallery() {
  return (
    <section id="gallery" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="clay-pill mb-4 inline-block px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-widest text-[color:var(--color-grape)]">
            Artistic gallery
          </span>
          <h2 className="font-display text-4xl font-semibold sm:text-5xl">
            Made with Bloom, hand-squished{" "}
            <span className="italic text-grad">by AI</span>
          </h2>
          <p className="mt-4 text-lg text-[color:var(--color-ink-soft)]">
            A peek at recent creations from the community — every petal modeled in
            puffy pastel clay.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <figure className="clay clay-press group cursor-default p-6">
                <div
                  className={`clay-tint ${item.grad} flex items-center justify-center rounded-[1.8rem] py-8 transition-transform duration-500 group-hover:scale-105`}
                >
                  <div className="animate-[float_8s_ease-in-out_infinite]">
                    <ClayBloom petals={item.petals} />
                  </div>
                </div>
                <figcaption className="mt-5 flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                  <span className="clay-pill px-3 py-1 font-display text-[0.7rem] font-semibold text-[color:var(--color-ink-soft)]">
                    {item.tag}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
