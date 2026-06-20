import { Reveal } from "./Reveal"

/*
  Platform / showcase — asymmetric Swiss split: oversized index figure + a
  diagrammatic stacked-layer panel built from hairline rules (no imagery).
*/
const LAYERS = [
  { k: "L4", name: "Applications", note: "Products & community apps" },
  { k: "L3", name: "Ecosystem fabric", note: "Shared liquidity & data" },
  { k: "L2", name: "Settlement rails", note: "Finality under 400ms" },
  { k: "L1", name: "Foundation", note: "Consensus & verification" },
]

export function Platform() {
  return (
    <section id="platform" className="border-t border-line bg-paper-2">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-12 gap-x-4 gap-y-12 py-14 md:py-24">
          {/* Left: label + statement */}
          <div className="col-span-12 lg:col-span-5">
            <span className="label flex items-center gap-3">
              <span className="inline-block size-2 bg-accent" />
              02 — Platform
            </span>
            <h2 className="mt-6 max-w-[16ch] font-display text-[32px] leading-[1.05] font-medium tracking-[-0.02em] text-ink md:text-[48px]">
              Four layers. One coherent stack.
            </h2>
            <p className="mt-6 max-w-[44ch] text-[15px] leading-relaxed text-mute">
              Every layer is documented, versioned and forkable. Build at the
              altitude you need — from raw consensus to finished product — on a
              single, rational foundation.
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-px border border-line bg-line">
              {[
                ["Latency", "<400ms"],
                ["Uptime", "99.99%"],
                ["Standards", "Open"],
                ["Lock-in", "None"],
              ].map(([k, v]) => (
                <div key={k} className="bg-paper-2 p-5">
                  <dt className="label">{k}</dt>
                  <dd className="mt-2 font-display text-[22px] font-semibold tracking-tight text-ink tabular">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right: stacked-layer diagram */}
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <div className="border border-line bg-paper">
              {LAYERS.map((l, i) => (
                <Reveal
                  key={l.k}
                  delay={i * 0.07}
                  className="group border-b border-line last:border-b-0"
                >
                  <div className="flex items-center gap-5 p-6 transition-colors group-hover:bg-paper-2 md:p-8">
                    <span className="flex size-12 shrink-0 items-center justify-center border border-line font-mono text-[13px] font-medium text-ink transition-colors group-hover:border-accent group-hover:text-accent">
                      {l.k}
                    </span>
                    <div className="flex-1">
                      <div className="font-display text-[18px] font-medium tracking-tight text-ink md:text-[20px]">
                        {l.name}
                      </div>
                      <div className="mt-1 text-[13px] text-mute">{l.note}</div>
                    </div>
                    <span className="hidden font-mono text-[11px] text-mute tabular sm:block">
                      0{4 - i}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
