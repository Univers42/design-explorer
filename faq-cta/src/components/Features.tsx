import { FadeDown } from "@/components/FadeDown"
import { features } from "@/data"

export function Features() {
  return (
    <section id="features" className="scroll-mt-20 px-5 py-24">
      <div className="mx-auto max-w-[1100px]">
        <div className="max-w-2xl">
          <FadeDown>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
              Why Wirefare
            </p>
          </FadeDown>
          <FadeDown delay={0.08}>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tighter-custom md:text-5xl">
              Built to move money, fairly.
            </h2>
          </FadeDown>
          <FadeDown delay={0.14}>
            <p className="mt-4 text-lg text-neutral-600">
              Everything you need to send across borders — fast, transparent and
              secure, on every device.
            </p>
          </FadeDown>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <FadeDown key={f.title} delay={(i % 3) * 0.06}>
              <div className="group h-full bg-white p-7 transition-colors hover:bg-neutral-50">
                <div className="grid size-11 place-items-center rounded-xl bg-neutral-900 text-white transition-transform group-hover:-translate-y-0.5">
                  <f.icon className="size-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">
                  {f.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-neutral-600">
                  {f.body}
                </p>
              </div>
            </FadeDown>
          ))}
        </div>
      </div>
    </section>
  )
}
