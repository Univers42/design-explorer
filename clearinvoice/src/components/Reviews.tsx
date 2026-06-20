import { REVIEWS } from "@/data"
import { Reveal } from "./Reveal"

export function Reviews() {
  return (
    <section id="reviews" className="border-y-[1.5px] border-ink bg-ink">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-36">
        <Reveal>
          <div className="flex items-center gap-3 text-paper/50">
            <span className="h-px w-10 bg-paper/30" />
            <span className="overline">From people who hate admin</span>
          </div>
          <h2 className="type-giant type-section mt-6 max-w-[16ch] text-paper">
            Quiet software, <span className="text-vermillion">loud</span>{" "}
            results.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-px border-[1.5px] border-paper/20 bg-paper/20 md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.08}>
              <figure className="flex h-full flex-col justify-between bg-ink p-8 sm:p-10">
                <span className="type-giant text-6xl leading-none text-vermillion">
                  &ldquo;
                </span>
                <blockquote className="mt-4 text-lg leading-relaxed text-paper">
                  {r.quote}
                </blockquote>
                <figcaption className="mt-10 border-t border-paper/20 pt-5">
                  <p className="font-semibold text-paper">{r.name}</p>
                  <p className="overline mt-1 text-paper/50">{r.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
