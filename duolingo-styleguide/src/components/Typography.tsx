import { SectionLabel } from "@/components/SectionLabel"
import { TYPE_SCALE } from "@/data"

export function Typography() {
  return (
    <section id="type" className="border-b-[4px] border-ink bg-white py-20">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
        <SectionLabel chip="02 · Type">typography</SectionLabel>
        <p className="mb-10 max-w-xl text-lg font-semibold text-muted-foreground">
          Set in <span className="font-black text-ink">Nunito</span> — rounded, friendly
          and chunky, the perfect Memphis voice for a language-learning system.
        </p>

        <div className="m-card divide-y-[3px] divide-dashed divide-ink bg-mcream">
          {TYPE_SCALE.map((t) => (
            <div
              key={t.size}
              className="flex flex-col gap-3 p-6 sm:flex-row sm:items-baseline sm:gap-8"
            >
              <div className="w-28 shrink-0">
                <div className="font-mono text-sm font-bold text-mblue">{t.size}</div>
                <div className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                  {t.meta}
                </div>
              </div>
              <div className={t.cls}>{t.sample}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
