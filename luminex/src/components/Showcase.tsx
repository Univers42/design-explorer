import { Play } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { shots } from "@/data"

export function Showcase() {
  return (
    <section id="showcase" className="scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <FadeUp>
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-pink">
            Showcase
          </p>
          <h2 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
            Made entirely with Luminex
          </h2>
        </FadeUp>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shots.map((s, i) => (
            <FadeUp key={s.title} delay={(i % 3) * 0.08}>
              <button
                type="button"
                className="group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-2xl border border-white/10 text-left"
              >
                <div
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${s.gradient[0]}, ${s.gradient[1]})`,
                  }}
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="grid size-14 place-items-center rounded-full bg-white/15 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                    <Play className="size-5 translate-x-0.5 fill-white text-white" />
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
                  <span className="text-lg font-semibold">{s.title}</span>
                  <span className="rounded-full bg-black/30 px-2.5 py-0.5 text-xs backdrop-blur">
                    {s.tag}
                  </span>
                </div>
              </button>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
