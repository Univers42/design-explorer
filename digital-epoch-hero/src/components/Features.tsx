import { FEATURES } from "@/data"
import { Reveal } from "./Reveal"

/*
  Products grid — strict modular 12-col Swiss grid.
  Each cell: index number, icon, title, body. Hairline gridlines between cells.
*/
export function Features() {
  return (
    <section id="products" className="border-t border-line bg-paper">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        {/* Section header */}
        <div className="grid grid-cols-12 gap-x-4 py-14 md:py-20">
          <div className="col-span-12 lg:col-span-3">
            <span className="label flex items-center gap-3">
              <span className="inline-block size-2 bg-accent" />
              01 — Products
            </span>
          </div>
          <div className="col-span-12 mt-6 lg:col-span-9 lg:mt-0">
            <h2 className="max-w-[20ch] font-display text-[32px] leading-[1.05] font-medium tracking-[-0.02em] text-ink md:text-[48px]">
              A composable foundation, not another walled platform.
            </h2>
          </div>
        </div>

        {/* Modular grid */}
        <div className="grid grid-cols-1 border-l border-line md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Icon = f.icon
            return (
              <Reveal
                key={f.no}
                delay={(i % 3) * 0.05}
                className="group border-b border-r border-line"
              >
                <div className="flex h-full flex-col p-7 transition-colors group-hover:bg-paper-2 md:p-9">
                  <div className="flex items-center justify-between">
                    <Icon
                      className="size-6 text-ink transition-colors group-hover:text-accent"
                      strokeWidth={1.5}
                    />
                    <span className="font-mono text-[12px] text-mute tabular">
                      {f.no}
                    </span>
                  </div>
                  <h3 className="mt-10 font-display text-[20px] font-medium tracking-tight text-ink md:text-[22px]">
                    {f.title}
                  </h3>
                  <p className="mt-3 max-w-[34ch] text-[14px] leading-relaxed text-mute">
                    {f.body}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
