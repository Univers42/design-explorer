import { LOGOS } from "@/data"

/*
  Seamless marquee — pure CSS keyframes (translateX 0 -> -50%), pause on hover,
  edge mask gradient. Swiss: wordmarks set in mono, divided by hairline pipes.
*/
export function Marquee() {
  const row = [...LOGOS, ...LOGOS]
  return (
    <section
      aria-label="Trusted by"
      className="border-y border-line bg-paper-2"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="flex items-center gap-6 px-5 py-5 md:px-10">
          <span className="label hidden shrink-0 md:block">
            Built&nbsp;with
          </span>
          <div
            className="relative flex-1 overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
            }}
          >
            <div className="marquee-track items-center">
              {row.map((name, i) => (
                <span
                  key={`${name}-${i}`}
                  className="flex items-center whitespace-nowrap px-8 font-mono text-[13px] font-medium uppercase tracking-[0.18em] text-mute"
                >
                  {name}
                  <span className="ml-8 inline-block h-3 w-px bg-line-soft" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
