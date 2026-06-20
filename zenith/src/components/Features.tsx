import { FEATURES } from "@/data"
import { Reveal } from "./Reveal"

export function Features() {
  return (
    <section id="product" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <Reveal className="max-w-3xl">
          <span className="label text-neutral-500">[ 01 — The product ]</span>
          <h2 className="mt-6 font-display text-5xl font-black leading-[0.9] tracking-tight md:text-7xl">
            Everything,
            <br />
            <em className="font-normal italic">nothing more.</em>
          </h2>
          <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-neutral-700">
            Six capabilities, one plane. We removed every feature that did not
            earn its place — so the ones that remain do exactly one thing,
            perfectly.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 border-t border-l border-black sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.no} delay={(i % 3) * 0.07}>
              <article className="group flex h-full flex-col border-b border-r border-black p-8 transition-none hover:bg-black hover:text-white md:p-10">
                <span className="label text-neutral-400 group-hover:text-neutral-500">
                  {f.no}
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold tracking-tight md:text-3xl">
                  {f.title}
                </h3>
                <p className="mt-4 font-body text-base leading-relaxed text-neutral-600 group-hover:text-neutral-300">
                  {f.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
