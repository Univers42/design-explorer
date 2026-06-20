import { Quote } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { Parallax } from "@/components/Parallax"
import { features } from "@/data"

export function Story() {
  return (
    <section id="story" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* --- the mission / founder beat (alternating image-text) --- */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal from="left">
            <p className="chapter-label text-primary">Prologue</p>
            <h2 className="narrative-xl mt-4 text-[clamp(2rem,4.5vw,3.4rem)]">
              We were tired of <span className="italic text-primary">quitting</span> halfway
              through.
            </h2>
            <div className="mt-6 space-y-4 text-pretty text-lg leading-relaxed text-ink-soft">
              <p>
                Three of us, three abandoned course libraries, one stubborn
                belief: people don&apos;t lack discipline — they lack a story
                worth finishing.
              </p>
              <p>
                So we rebuilt learning the way the best books are written.
                A clear arc. A reason to turn the page. Someone in your corner who
                remembers chapter one. Learnly is that book, and you&apos;re the
                protagonist.
              </p>
            </div>

            <figure className="mt-8 rounded-2xl border border-paper-edge bg-card p-6 shadow-[0_24px_60px_-40px_rgba(42,33,24,0.5)]">
              <Quote className="size-6 text-ember-deep" />
              <blockquote className="font-display mt-3 text-xl italic leading-snug text-foreground">
                &ldquo;A syllabus tells you what to learn. A story makes you
                <span className="text-primary"> want</span> to.&rdquo;
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-ember-deep to-gold font-display text-sm font-700 text-paper">
                  EL
                </span>
                <span className="text-sm">
                  <span className="font-semibold text-foreground">Elif Lindqvist</span>
                  <span className="block text-ink-soft">Founder & Head Storyteller</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>

          {/* visual: a stacked "manuscript" collage with parallax depth */}
          <Reveal from="right" delay={0.1} className="relative">
            <Parallax distance={36} className="relative mx-auto max-w-md">
              <div className="ember-glow absolute -inset-8 -z-10 rounded-[3rem]" />
              <div className="relative space-y-4">
                <div className="rotate-[-2deg] rounded-2xl border border-paper-edge bg-paper p-6 shadow-[0_28px_70px_-40px_rgba(42,33,24,0.55)]">
                  <p className="chapter-label text-ink-soft">Draft I — 2021</p>
                  <p className="font-display mt-2 text-lg leading-relaxed text-foreground">
                    &ldquo;What if a course felt like a campfire, not a
                    classroom?&rdquo;
                  </p>
                </div>
                <div className="ml-8 rotate-[2deg] rounded-2xl border border-paper-edge bg-gradient-to-br from-twilight to-twilight-2 p-6 text-paper shadow-[0_28px_70px_-40px_rgba(42,33,24,0.65)]">
                  <p className="chapter-label text-ember">Draft VII — today</p>
                  <p className="font-display mt-2 text-lg leading-relaxed">
                    2.1M learners. 94% finish the story they start.
                  </p>
                  <div className="mt-4 flex -space-x-2">
                    {["#fdb181", "#d99a2b", "#7c5cff", "#f08a4b"].map((c, i) => (
                      <span
                        key={i}
                        className="size-7 rounded-full border-2 border-twilight"
                        style={{ background: c }}
                      />
                    ))}
                    <span className="grid size-7 place-items-center rounded-full border-2 border-twilight bg-paper text-[0.6rem] font-bold text-twilight">
                      +2M
                    </span>
                  </div>
                </div>
              </div>
            </Parallax>
          </Reveal>
        </div>

        {/* --- the craft / feature beats --- */}
        <div className="mt-28">
          <Reveal className="max-w-2xl">
            <p className="chapter-label text-primary">How the story holds together</p>
            <h2 className="narrative-xl mt-4 text-[clamp(1.9rem,4vw,3rem)]">
              Four things make a journey one you actually{" "}
              <span className="italic text-primary">finish</span>.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.08} from="up">
                <article className="group h-full rounded-2xl border border-paper-edge bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-40px_rgba(42,33,24,0.5)]">
                  <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-ember/40 to-secondary text-primary transition-transform duration-500 group-hover:-rotate-6">
                    <f.icon className="size-6" />
                  </span>
                  <h3 className="font-display mt-5 text-xl font-700 text-foreground">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-pretty leading-relaxed text-ink-soft">
                    {f.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
