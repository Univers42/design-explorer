import { Star } from "lucide-react"
import { Reveal } from "./Reveal"
import { WaitlistForm } from "./WaitlistForm"

export function CtaBanner() {
  return (
    <section className="relative mx-auto max-w-5xl px-4 py-20">
      <Reveal>
        <div className="chrome-panel scanlines relative overflow-hidden rounded-[2rem] px-6 py-14 text-center sm:px-12">
          {/* glossy bubble accents */}
          <div
            className="y2k-bubble absolute -left-10 -top-10 h-40 w-40"
            style={{ background: "radial-gradient(circle at 35% 30%, #ff8ad0, #ff2e9a 55%, transparent 72%)" }}
          />
          <div
            className="y2k-bubble absolute -bottom-12 -right-8 h-48 w-48"
            style={{ background: "radial-gradient(circle at 40% 30%, #9ffcff, #00b3ff 55%, transparent 72%)", animationDelay: "1s" }}
          />

          <Star className="sparkle left-[12%] top-[18%] h-5 w-5 text-[#00ffff]" fill="currentColor" strokeWidth={0} />
          <Star className="sparkle right-[14%] bottom-[22%] h-6 w-6 text-[#ff69b4]" fill="currentColor" strokeWidth={0} style={{ animationDelay: "0.8s" }} />

          <div className="relative z-10 mx-auto max-w-2xl">
            <h2
              className="text-balance text-4xl font-black leading-tight tracking-tight sm:text-5xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span className="chrome-text">Ready to build</span>{" "}
              <span className="holo-text">the future?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-white/75">
              Join 12,480 builders on the waitlist. Early birds skip the queue and
              keep founder pricing forever ✦
            </p>
            <div className="mx-auto mt-8 max-w-xl">
              <WaitlistForm />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
