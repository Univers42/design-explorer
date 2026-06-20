import { FadeUp } from "@/components/FadeUp"

const CLIENTS = [
  "northwind",
  "atlas pay",
  "vela health",
  "ironclad",
  "polaris",
  "meridian",
]

const BADGES = ["SOC 2 Type II", "ISO 27001", "GDPR", "HIPAA", "FedRAMP-ready"]

export function TrustStrip() {
  return (
    <section className="border-y border-white/10 bg-black px-5 py-12 sm:px-6 md:px-10">
      <FadeUp className="mx-auto max-w-6xl">
        <p className="text-center text-xs tracking-[0.25em] text-white/40 uppercase">
          trusted to guard the work of
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
          {CLIENTS.map((c) => (
            <span
              key={c}
              className="font-display text-xl font-medium tracking-tight text-white/45 transition-colors hover:text-white/80 sm:text-2xl"
            >
              {c}
            </span>
          ))}
        </div>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2">
          {BADGES.map((b) => (
            <span
              key={b}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60"
            >
              {b}
            </span>
          ))}
        </div>
      </FadeUp>
    </section>
  )
}
