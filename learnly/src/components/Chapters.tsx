import { Reveal } from "@/components/Reveal"
import { chapters } from "@/data"

export function Chapters() {
  return (
    <section
      id="chapters"
      className="relative overflow-hidden bg-twilight py-24 text-paper sm:py-32"
    >
      {/* night-chapter starfield */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(124,92,255,0.18),transparent_55%)]" />
        {[...Array(26)].map((_, i) => (
          <span
            key={i}
            className="twinkle absolute rounded-full bg-paper"
            style={{
              top: `${(i * 71) % 96 + 2}%`,
              left: `${(i * 43) % 96 + 2}%`,
              width: i % 4 === 0 ? 3 : 2,
              height: i % 4 === 0 ? 3 : 2,
              animationDelay: `${(i % 6) * 0.5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="chapter-label text-ember">The arc</p>
          <h2 className="narrative-xl mt-4 text-[clamp(2rem,4.5vw,3.4rem)]">
            Four chapters, one{" "}
            <span className="italic text-ember">transformation</span>.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-paper/70">
            Every Learnly journey follows the same satisfying shape — the one
            stories have used for a thousand years.
          </p>
        </Reveal>

        {/* timeline */}
        <div className="relative mt-16">
          {/* spine */}
          <div className="story-spine absolute left-6 top-0 h-full w-[3px] rounded-full sm:left-1/2 sm:-translate-x-1/2" />

          <ol className="space-y-12">
            {chapters.map((c, i) => {
              const right = i % 2 === 1
              return (
                <li key={c.no} className="relative">
                  <Reveal from={right ? "right" : "left"} amount={0.3}>
                    <div
                      className={`relative flex items-start gap-5 sm:w-1/2 ${
                        right ? "sm:ml-auto sm:flex-row" : "sm:flex-row-reverse"
                      }`}
                    >
                      {/* node on the spine */}
                      <span
                        className={`absolute top-1 z-10 grid size-12 place-items-center rounded-full border-4 border-twilight bg-gradient-to-br from-ember-deep to-gold text-paper shadow-[0_0_0_6px_rgba(253,177,129,0.12)] left-0 ${
                          right
                            ? "sm:-left-6 sm:-translate-x-1/2"
                            : "sm:-right-6 sm:left-auto sm:translate-x-1/2"
                        }`}
                      >
                        <c.icon className="size-5" />
                      </span>

                      {/* card */}
                      <div
                        className={`ml-16 flex-1 rounded-2xl border border-plum/25 bg-twilight-2/70 p-6 backdrop-blur-sm sm:ml-0 ${
                          right ? "sm:mr-16" : "sm:ml-16"
                        }`}
                      >
                        <p className="chapter-label text-ember">{c.no}</p>
                        <h3 className="font-display mt-2 text-2xl font-700">
                          {c.title}
                        </h3>
                        <p className="mt-3 text-pretty leading-relaxed text-paper/70">
                          {c.body}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
