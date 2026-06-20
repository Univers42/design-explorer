import { Reveal } from "@/components/Reveal"

const LOGOS = ["INTERSCOPE", "SPOTIFY", "Nexera", "M3", "LAURA COLE", "vertex"]

export function Logos() {
  return (
    <section className="border-y border-border bg-white py-12">
      <Reveal className="mx-auto max-w-7xl px-6">
        <p className="font-mono-label mb-7 text-center text-[11px] text-zinc-400">
          Trusted by fast-moving teams worldwide
        </p>
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />
          <div className="marquee flex w-max gap-16">
            {[...LOGOS, ...LOGOS].map((name, i) => (
              <span
                key={i}
                className="press cursor-default text-xl font-semibold tracking-tight text-zinc-300 transition-colors duration-150 hover:text-zinc-700"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
