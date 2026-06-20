import { ShieldCheck, ArrowUpRight } from "lucide-react"
import { VideoBg } from "@/components/VideoBg"
import { FadeUp } from "@/components/FadeUp"

export function SecuritySection() {
  return (
    <section
      id="mission"
      className="relative h-screen min-h-[600px] w-full scroll-mt-24 overflow-hidden bg-black"
    >
      <VideoBg
        src="/security.mp4"
        overlayClassName="bg-gradient-to-b from-black via-black/30 to-black"
      />

      {/* Top fade so the section blends from the band above it. */}
      <div className="pointer-events-none absolute top-0 right-0 left-0 z-10 h-40 bg-gradient-to-b from-black to-transparent" />
      <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 h-40 bg-gradient-to-t from-black to-transparent" />

      <div className="relative z-20 mx-auto flex h-full w-full max-w-[1320px] flex-col justify-center px-5 sm:px-6 md:px-10">
        <FadeUp className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-signal/30 bg-signal/10 px-3 py-1 text-xs font-medium text-signal">
            <ShieldCheck className="size-3.5" />
            zero-knowledge by default
          </span>
          <h2 className="hero-title font-display mt-6 text-[12vw] font-medium tracking-tight text-white sm:text-6xl md:text-7xl">
            nothing leaves
            <br />
            unguarded.
          </h2>
          <p className="mt-6 max-w-xl text-base font-light text-white/80 sm:text-lg">
            Every packet is sealed at the edge and stays sealed end-to-end. We
            cannot read your files — and neither can anyone who intercepts them.
            Your keys never touch our servers.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#offerings"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
            >
              explore the architecture
              <ArrowUpRight className="size-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
            >
              talk to security
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
