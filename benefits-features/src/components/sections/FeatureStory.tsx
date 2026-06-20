export default function FeatureStory() {
  return (
    <section id="feature-story" className="py-20 lg:py-28">
      <div className="mx-auto w-[92%] max-w-[1100px]">
        <div className="rule-heavy flex items-baseline justify-between gap-4 pt-4">
          <span className="label-mono text-vermillion">Section C · The Dispatch</span>
          <span className="label-mono text-ink-faint">Long read · 4 min</span>
        </div>

        {/* Headline + standfirst */}
        <div className="reveal mt-10 max-w-[28ch]">
          <h2
            className="font-serif tracking-[-0.03em] text-ink text-balance"
            style={{ fontWeight: 600, fontSize: "clamp(2.4rem, 7vw, 5.2rem)", lineHeight: 0.96 }}
          >
            A feature list, set like a front page.
          </h2>
        </div>
        <p className="reveal mt-6 max-w-[52ch] font-serif text-xl italic leading-snug text-ink-soft">
          How an ordinary table of benefits became a magazine — with columns
          that breathe, numerals that count, and one red line of intent.
        </p>

        <div className="reveal mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-rule py-3">
          <span className="label-mono text-ink">By the Features Desk</span>
          <span className="text-rule">/</span>
          <span className="label-mono text-ink-faint">Photography, the grid</span>
          <span className="text-rule">/</span>
          <span className="label-mono text-ink-faint">Saturday Edition</span>
        </div>

        {/* Body in true magazine columns with a drop cap */}
        <div className="editorial-columns dropcap reveal mt-10 font-sans text-[1.05rem] leading-[1.72] text-ink-soft">
          <p className="mb-5">
            Performance rarely fails for lack of features. It fails for lack of
            shape. So we took the same benefits everyone lists — fast, secure,
            modular — and gave them a layout with a point of view: an asymmetric
            grid, a serif that carries weight, and white space treated as a
            material, not an absence.
          </p>
          <p className="mb-5">
            The result reads like a Saturday paper. Each capability becomes a
            standing column. Each metric becomes a numeral you can trust. The
            accent is used exactly once per idea, the way a good editor spends a
            highlight — sparingly, and only where the eye should land.
          </p>

          {/* Pull quote breaks the columns */}
          <figure className="my-7 break-inside-avoid border-l-[3px] border-vermillion pl-5">
            <blockquote className="pull-quote text-2xl text-ink">
              “Built to connect — with people, purpose, and the momentum that
              moves you forward.”
            </blockquote>
            <figcaption className="label-mono mt-3 text-ink-faint">
              — The Connections column
            </figcaption>
          </figure>

          <p className="mb-5">
            Smart features should move with you: fast, flexible, and built for
            everyday action. Visionary precision play is not a slogan here; it is
            a constraint we held the layout to. If a feature could not earn a
            column, it did not make the issue.
          </p>
          <p>
            What remains is a comprehensive collection, tailored for maximum
            performance and everyday agility — and laid out so the benefit is the
            first thing you read, not the last thing you find.
          </p>
        </div>
      </div>
    </section>
  )
}
