import { RITUAL } from "@/data"

export default function Ritual() {
  return (
    <section
      id="pages"
      className="border-t-[1.5px] border-ink bg-paper-2 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* left: editorial column */}
          <div className="lg:col-span-5">
            <span className="label-mono">§ Daily Pages</span>
            <h2 className="mt-3 font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
              A practice that reads like a book.
            </h2>
            <p className="mt-5 font-body text-lg leading-relaxed text-ink-soft">
              No streaks to break, no dopamine to chase. Three small movements,
              repeated until they feel like turning a page — because that is
              precisely what they are.
            </p>

            <figure className="mt-8 border-l-[3px] border-stamp pl-5">
              <blockquote className="font-display text-2xl italic leading-snug text-ink">
                “I stopped managing my wellness and started reading it.”
              </blockquote>
              <figcaption className="mt-3 label-mono">
                — A. Mercier, early reader
              </figcaption>
            </figure>
          </div>

          {/* right: numbered ledger of steps */}
          <ol className="lg:col-span-7">
            {RITUAL.map((r, i) => (
              <li
                key={r.step}
                className={
                  "flex gap-6 py-7 " +
                  (i !== 0 ? "border-t border-ink/20" : "")
                }
              >
                <span className="font-display text-4xl font-semibold leading-none text-ink/30">
                  {r.step}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-medium text-ink">
                    {r.title}
                  </h3>
                  <p className="mt-2 font-body leading-relaxed text-pencil">
                    {r.body}
                  </p>
                </div>
              </li>
            ))}
            <li className="cut-line mt-2 pt-6">
              <p className="font-body text-sm italic text-faint">
                ✂ Tear here to begin. The first page is always free.
              </p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}
