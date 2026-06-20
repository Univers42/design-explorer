import { FadeUp } from "./FadeUp"
import { telemetry } from "@/data"

export function Telemetry() {
  return (
    <section id="telemetry" className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <FadeUp>
        <div className="glass-strong glass-sheen relative overflow-hidden rounded-[var(--radius-window)] px-6 py-10 sm:px-10">
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(circle at 15% 0%, rgba(46,139,255,0.18), transparent 45%), radial-gradient(circle at 85% 100%, rgba(157,123,255,0.16), transparent 45%)",
            }}
            aria-hidden
          />
          <div className="relative grid grid-cols-2 gap-8 lg:grid-cols-4">
            {telemetry.map((t, i) => (
              <FadeUp key={t.label} delay={i * 0.07} className="text-center lg:text-left">
                <p className="font-display text-4xl font-semibold text-gradient sm:text-5xl">
                  {t.value}
                </p>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-ink-faint)]">
                  {t.label}
                </p>
              </FadeUp>
            ))}
          </div>
        </div>
      </FadeUp>
    </section>
  )
}
