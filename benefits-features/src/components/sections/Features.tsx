import { FEATURES } from "@/data"

export default function Features() {
  return (
    <section id="features" className="border-t border-rule bg-paper-2/40 py-20 lg:py-28">
      <div className="mx-auto w-[92%] max-w-[1320px]">
        <div className="rule-heavy flex flex-wrap items-end justify-between gap-4 pt-4">
          <div>
            <span className="label-mono text-vermillion">Section B · Departments</span>
            <h2
              className="mt-3 font-serif tracking-[-0.025em] text-ink"
              style={{ fontWeight: 600, fontSize: "clamp(2rem, 5vw, 3.6rem)", lineHeight: 1 }}
            >
              The feature index
            </h2>
          </div>
          <p className="max-w-[36ch] font-sans text-ink-faint leading-relaxed">
            Six standing columns, filed each issue. Every feature earns its place
            on the page.
          </p>
        </div>

        {/* Magazine department grid with hairline rules */}
        <div className="mt-12 grid grid-cols-1 gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ no, icon: Icon, kicker, title, body }) => (
            <article
              key={no}
              className="reveal group relative flex flex-col bg-paper p-7 transition-colors hover:bg-card md:p-8"
            >
              <div className="flex items-start justify-between">
                <span
                  className="tnum font-serif text-2xl text-ink/30 transition-colors group-hover:text-vermillion"
                  style={{ fontWeight: 700 }}
                >
                  {no}
                </span>
                <span className="grid size-11 place-items-center border border-ink text-ink transition-colors group-hover:bg-ink group-hover:text-paper">
                  <Icon className="size-5" />
                </span>
              </div>

              <span className="label-mono mt-7 text-vermillion">{kicker}</span>
              <h3
                className="mt-2 font-serif text-2xl tracking-[-0.01em] text-ink"
                style={{ fontWeight: 600 }}
              >
                {title}
              </h3>
              <p className="mt-3 font-sans text-[0.98rem] leading-[1.6] text-ink-soft">
                {body}
              </p>

              <span className="mt-6 inline-block w-10 border-t-2 border-ink transition-all group-hover:w-16 group-hover:border-vermillion" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
