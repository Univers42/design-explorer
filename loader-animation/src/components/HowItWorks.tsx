import { Reveal } from "./Reveal"

const STEPS = [
  {
    n: "01",
    title: "Install the kit",
    body: "One package, zero peer-dependency drama.",
    code: "npm i loomkit",
  },
  {
    n: "02",
    title: "Mount the loader",
    body: "Wrap your app and pass an onComplete handler.",
    code: "<LoadingScreen onComplete={done} />",
  },
  {
    n: "03",
    title: "Ship with character",
    body: "Boot animation runs once, then fades into your app.",
    code: "// 3.1s of tactile delight",
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="px-3 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-12 text-center">
            <span className="brushed inset-well mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-leather-dark">
              Three turns of the key
            </span>
            <h2 className="emboss-brass font-serif text-4xl italic text-brass-light md:text-6xl">
              From install to delight in minutes
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <div className="leather grain raise stitch relative flex h-full flex-col rounded-tactile p-6">
                <span className="brass bevel-brass emboss-brass mb-5 flex h-14 w-14 items-center justify-center rounded-full font-mono text-xl font-black text-walnut">
                  {s.n}
                </span>
                <h3 className="emboss-brass font-serif text-2xl italic text-brass-light">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-parchment/75">{s.body}</p>
                <code className="brushed inset-well mt-5 block rounded-lg px-3 py-2 font-mono text-xs text-walnut">
                  {s.code}
                </code>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
