import { FadeUp } from "./FadeUp"
import { capacityStats, operationsSteps } from "@/data"

export function Capacity() {
  return (
    <>
      <section id="capacity" className="relative py-24">
        <div className="mx-auto max-w-[1180px] px-4">
          <FadeUp>
            <div className="layer-card elev-3 grid-overlay relative overflow-hidden rounded-3xl p-8 sm:p-12">
              <span className="eyebrow relative">Capacity</span>
              <h2
                className="relative mt-3 max-w-2xl font-normal leading-[1.05]"
                style={{ fontSize: "clamp(26px,3vw,42px)" }}
              >
                Provision once. Grow without re-architecting.
              </h2>
              <div className="relative mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
                {capacityStats.map((s) => (
                  <div
                    key={s.label}
                    className="bg-bg-2/90 p-6 backdrop-blur transition-colors hover:bg-bg-2"
                  >
                    <div
                      className="text-accent-2"
                      style={{ fontFamily: "var(--font-mono)", fontSize: "clamp(28px,3vw,40px)" }}
                    >
                      {s.value}
                    </div>
                    <div className="mt-1 text-sm text-muted">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <section id="operations" className="relative pb-24 pt-4">
        <div className="mx-auto max-w-[1180px] px-4">
          <FadeUp>
            <span className="eyebrow">Operations</span>
            <h2
              className="mt-3 max-w-2xl font-normal leading-[1.05]"
              style={{ fontSize: "clamp(26px,3vw,42px)" }}
            >
              From zero to provisioned in three layers.
            </h2>
          </FadeUp>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {operationsSteps.map((s, i) => (
              <FadeUp key={s.step} delay={i * 0.1}>
                <div
                  className="layer-card lift relative h-full rounded-2xl p-7"
                  style={{ marginTop: `${i * 18}px` }}
                >
                  <span
                    className="float-badge absolute -top-4 left-7 grid size-11 place-items-center rounded-xl bg-accent-2 text-bg"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {s.step}
                  </span>
                  <h3 className="mt-6 text-lg text-ink">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
