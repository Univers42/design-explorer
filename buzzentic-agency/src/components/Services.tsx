import { SERVICES } from "@/data"
import { Reveal } from "@/components/Reveal"
import { SectionHead } from "@/components/SectionHead"

/* Flat service grid: icon inside a solid colored square, hard ink border,
   no shadow/gradient. Card flips to its accent color on hover. */
export function Services() {
  return (
    <section id="services" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          kicker="What we do"
          title="Six flat-out ways we make you go viral"
          sub="No fluff, no funnels you don't need. Just the short-form machine that turns posts into reach."
        />

        <div className="mt-12 grid grid-cols-1 gap-0 border-2 border-ink sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = s.icon
            return (
              <Reveal key={s.title} delay={(i % 3) * 0.06}>
                <div className="group h-full border-2 border-ink bg-paper p-7 flat-t hover:bg-cloud">
                  {/* solid color icon container */}
                  <div
                    className={`mb-5 inline-grid size-12 place-items-center rounded-[2px] border-2 border-ink ${s.color} ${s.on}`}
                  >
                    <Icon className="size-6" />
                  </div>
                  <h3 className="text-xl font-extrabold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/70">{s.body}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
