import { logos } from "@/data"

export function LogoStrip() {
  return (
    <section className="border-y border-white/10 px-5 py-8">
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
          Trusted by studios & teams
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {logos.map((l) => (
            <span
              key={l}
              className="text-lg font-semibold tracking-tight text-white/35"
            >
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
