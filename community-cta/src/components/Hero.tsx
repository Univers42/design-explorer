import { Sparkles, Star } from "lucide-react"
import { HeroVideoBg } from "./HeroVideoBg"
import { JoinForm } from "./JoinForm"
import { MemberStack } from "./MemberStack"

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden text-white"
    >
      <HeroVideoBg />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 pb-16 pt-32 text-center sm:px-8">
        {/* Eyebrow pill */}
        <div className="reveal is-in mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-1.5 text-sm font-medium text-white/85 backdrop-blur">
          <Sparkles className="size-4 text-cyan" />
          The community for people who build the future
        </div>

        {/* Oversized headline — the protagonist */}
        <h1 className="hero-headline reveal is-in mx-auto max-w-4xl text-balance">
          Subscribe to the
          <br className="hidden sm:block" /> community that{" "}
          <span className="text-aurora">actually ships</span>.
        </h1>

        <p className="reveal is-in mx-auto mt-6 max-w-2xl text-lg text-white/75 sm:text-xl">
          Get exclusive access to cutting-edge tech insights, industry trends and
          expert advice delivered straight to your inbox. Join our growing
          community today.
        </p>

        {/* Single dominant CTA */}
        <div className="reveal is-in mx-auto mt-9 max-w-xl" id="join">
          <JoinForm tone="dark" id="hero-join" />
          <p className="mt-3 text-sm text-white/55">
            One thoughtful issue a week. No spam, unsubscribe anytime.
          </p>
        </div>

        {/* Social proof */}
        <div className="reveal is-in mt-8 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
          <MemberStack tone="dark" />
          <div className="hidden h-6 w-px bg-white/15 sm:block" />
          <div className="flex items-center gap-1.5 text-sm text-white/80">
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-cyan text-cyan" />
              ))}
            </span>
            <span>Rated 4.9/5 by members</span>
          </div>
        </div>
      </div>

      {/* Bottom fade into the next section */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28"
        style={{
          background: "linear-gradient(180deg, transparent, var(--color-background))",
        }}
        aria-hidden
      />
    </section>
  )
}
