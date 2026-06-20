import { JoinForm } from "./JoinForm"
import { MemberStack } from "./MemberStack"

export function FinalCta() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
      <div className="reveal relative overflow-hidden rounded-[2.25rem] border border-primary/15 bg-ink px-6 py-16 text-center text-white sm:px-12 sm:py-20">
        <div className="aurora absolute inset-0 opacity-70" aria-hidden />
        <div className="grid-noise absolute inset-0 opacity-50" aria-hidden />

        <div className="relative z-10 mx-auto max-w-2xl">
          <h2 className="hero-headline text-balance" style={{ fontSize: "clamp(2.25rem,5.5vw,4rem)" }}>
            Ready to join the <span className="text-aurora">orbit</span>?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/75">
            Drop your email and get this week's issue plus the three most-loved
            briefings of all time, instantly.
          </p>

          <div className="mx-auto mt-8 max-w-xl">
            <JoinForm tone="dark" id="final-join" />
          </div>

          <div className="mt-8 flex justify-center">
            <MemberStack tone="dark" />
          </div>
        </div>
      </div>
    </section>
  )
}
