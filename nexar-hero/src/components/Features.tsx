import { FEATURES } from "@/data"
import { cn } from "@/lib/utils"

export function Features() {
  return (
    <section id="features" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#36e0d2]">
            Features
          </span>
          <h2 className="mt-3 text-balance font-serif-display text-4xl text-white sm:text-5xl">
            Everything in view, nothing in your way
          </h2>
          <p className="mt-4 text-white/70">
            Six layers of clarity, fused into one frosted surface. Each one floats
            above your work — close enough to use, light enough to ignore.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => {
            const Icon = f.icon
            return (
              <article
                key={f.title}
                className={cn(
                  "glass glass-sheen group rounded-3xl p-6 transition-transform hover:-translate-y-1",
                  f.tint === "iris" ? "glass-tint-iris" : "glass-tint-rose"
                )}
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/20 text-white shadow-inner transition-transform group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{f.body}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
