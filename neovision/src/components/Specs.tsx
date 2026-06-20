import { FadeUp } from "@/components/FadeUp"
import { SectionHeader } from "@/components/SectionHeader"
import { SPECS } from "@/data"

export function Specs() {
  return (
    <section id="specs" className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 md:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeader
            align="left"
            eyebrow="Tech Specs"
            title={
              <>
                The hardware behind the{" "}
                <span className="text-gradient">vision.</span>
              </>
            }
            body="NeoVision reference hardware pairs custom silicon with dual micro-OLED displays to hit an 8 ms motion-to-photon budget — the threshold where the digital stops feeling digital."
          />

          <FadeUp delay={0.1} className="w-full">
            <dl className="overflow-hidden rounded-3xl border border-white/10 bg-card/40">
              {SPECS.map((s, i) => (
                <div
                  key={s.k}
                  className={`flex items-center justify-between gap-4 px-6 py-4 ${
                    i !== SPECS.length - 1 ? "border-b border-white/8" : ""
                  }`}
                >
                  <dt className="text-sm text-muted-foreground">{s.k}</dt>
                  <dd className="text-right font-display text-sm font-medium text-foreground">
                    {s.v}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
