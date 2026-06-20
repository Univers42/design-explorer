import { FadeUp } from "./FadeUp"
import { Gauge } from "./Gauge"

const BARS = [42, 68, 55, 90, 73, 61, 84, 49, 77, 66, 95, 58]

export function Showcase() {
  return (
    <section id="showcase" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <span className="grad-brass sk-gloss sk-raised inline-block rounded-full px-4 py-1 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-[#2a1d09]">
            The Control Deck
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-foreground sk-engrave sm:text-5xl">
            Your whole estate, on one panel
          </h2>
        </FadeUp>

        {/* Outer machined chassis */}
        <FadeUp delay={0.05} className="mt-14">
          <div className="tex-brushed tex-noise sk-raised sk-gloss relative rounded-[2rem] border border-black/15 p-3 sm:p-4">
            {/* screw heads */}
            {["left-4 top-4", "right-4 top-4", "left-4 bottom-4", "right-4 bottom-4"].map((p) => (
              <span key={p} className={`absolute ${p} grad-steel sk-inset z-20 size-3.5 rounded-full`} aria-hidden="true" />
            ))}

            {/* Inner dark CRT-like screen */}
            <div className="tex-leather tex-noise sk-inset relative overflow-hidden rounded-[1.5rem] p-5 sm:p-8">
              <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background:repeating-linear-gradient(0deg,#fff_0_1px,transparent_1px_3px)]" />

              <div className="relative grid gap-5 lg:grid-cols-[1.4fr_1fr]">
                {/* throughput chart */}
                <div className="grad-steel sk-inset rounded-2xl border border-black/20 p-5">
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#2c2a24]">
                      Cluster Throughput
                    </p>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] text-[#3a5c45]">
                      <span className="sk-led size-1.5 rounded-full text-led bg-led animate-led-pulse" />
                      LIVE
                    </span>
                  </div>
                  <div className="mt-5 flex h-40 items-end gap-1.5">
                    {BARS.map((h, i) => (
                      <div
                        key={i}
                        className="grad-brass sk-gloss flex-1 rounded-t-md"
                        style={{ height: `${h}%` }}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <div className="mt-3 flex justify-between font-mono text-[0.6rem] uppercase tracking-widest text-[#2c2a24]/60">
                    <span>00:00</span>
                    <span>req/s · last 12h</span>
                    <span>NOW</span>
                  </div>
                </div>

                {/* instrument stack */}
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-2 gap-3">
                    <Gauge label="CPU" value="71%" needle={26} />
                    <Gauge label="MEM" value="54%" needle={4} tone="green" />
                  </div>
                  <div className="grad-steel sk-inset rounded-2xl border border-black/20 p-4">
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-[#2c2a24]">
                      Region Status
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {[
                        ["us-east-1", "led"],
                        ["eu-west-2", "led"],
                        ["ap-south-1", "led-amber"],
                        ["sa-east-1", "led"],
                      ].map(([region, tone]) => (
                        <li
                          key={region}
                          className="flex items-center justify-between font-mono text-xs text-[#2c2a24]"
                        >
                          <span>{region}</span>
                          <span
                            className={`sk-led size-2 rounded-full ${
                              tone === "led-amber" ? "text-led-amber bg-led-amber" : "text-led bg-led"
                            } animate-led-pulse`}
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
