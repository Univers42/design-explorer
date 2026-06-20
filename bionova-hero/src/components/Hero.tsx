import { ArrowUpRight, Play, ArrowRight } from "lucide-react"
import { HlsVideoBg } from "./HlsVideoBg"
import { HLS, PARTNERS } from "@/data"

function scrollTo(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
}

export function Hero() {
  return (
    <section
      id="top"
      className="flex min-h-screen flex-col lg:h-screen lg:overflow-hidden"
    >
      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-5 pb-8 lg:px-16 lg:pb-[82px]">
        <div className="grid flex-1 items-stretch gap-8 lg:grid-cols-2">
          {/* LEFT COLUMN */}
          <div className="fade-up flex flex-col justify-between">
            {/* top group */}
            <div className="pt-6 lg:pt-10">
              <h1 className="text-[2rem] font-normal leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem] xl:text-7xl">
                <span className="inline-flex items-center gap-3 align-middle">
                  <span
                    className="inline-block h-10 w-20 rounded-pill bg-cover bg-center align-middle sm:h-12 sm:w-24"
                    style={{
                      backgroundImage:
                        "linear-gradient(135deg, hsl(213 84% 62%), hsl(170 60% 45%))",
                    }}
                    aria-hidden="true"
                  />
                  <span>World-class</span>
                </span>
                <br />
                consultants that
                <br />
                <span className="inline-flex flex-wrap items-center gap-x-3 align-middle">
                  <span>empower</span>
                  <button
                    type="button"
                    onClick={() => scrollTo("#about")}
                    className="inline-flex items-center gap-2 rounded-pill border-2 border-foreground px-4 py-1.5 text-sm font-medium transition-colors hover:bg-foreground hover:text-white sm:text-base lg:text-lg"
                  >
                    <Play className="size-4 fill-current" />
                    How do we work
                  </button>
                </span>
                <br />
                biotech leaders
              </h1>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-5 pt-6">
                <button
                  type="button"
                  onClick={() => scrollTo("#contact")}
                  className="inline-flex items-center gap-2 rounded-pill bg-hero-btn px-6 py-3 text-base font-semibold text-white shadow-[0_14px_34px_-12px_hsl(213_84%_62%/0.8)] transition-transform hover:scale-[1.05]"
                >
                  Contact us
                  <ArrowUpRight className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo("#contact")}
                  className="text-base font-semibold underline underline-offset-4 transition-colors hover:text-hero-btn-strong"
                >
                  Request a call
                </button>
              </div>
            </div>

            {/* bottom group (desktop only) */}
            <div className="hidden lg:block">
              <p className="max-w-md text-sm text-muted-foreground">
                Bionova is a venture studio and consulting firm built by
                operators who have founded, funded and scaled life-science
                companies. We turn breakthrough science into companies the world
                needs.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
                {PARTNERS.map((p) => (
                  <span
                    key={p}
                    className="text-2xl font-bold text-foreground/35"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div
            className="fade-up flex flex-col gap-4 pt-2 lg:pt-10"
            style={{ animationDelay: "150ms" }}
          >
            {/* Card 1 (large) */}
            <article className="relative min-h-[220px] flex-1 overflow-hidden rounded-[1.5rem] bg-black lg:rounded-[2.5rem]">
              <HlsVideoBg src={HLS.main} />
              <div className="relative z-10 flex h-full flex-col justify-between p-6 lg:p-8">
                <h2 className="max-w-sm text-2xl font-semibold text-white lg:text-3xl">
                  If you&apos;re ready to build your bioventure, let&apos;s get
                  in touch.
                </h2>
                <div className="flex items-end justify-between gap-4 pt-6">
                  <p className="max-w-xs text-sm text-white/85">
                    From first principles to first patients — we build alongside
                    you.
                  </p>
                  <button
                    type="button"
                    aria-label="Get in touch"
                    onClick={() => scrollTo("#contact")}
                    className="grid size-12 shrink-0 place-items-center rounded-pill bg-background text-foreground transition-transform hover:scale-110"
                  >
                    <ArrowUpRight className="size-5" />
                  </button>
                </div>
              </div>
            </article>

            {/* Cards 2 & 3 */}
            <div className="grid flex-1 grid-cols-2 gap-3 lg:gap-4">
              {/* Card 2 — locations */}
              <article className="relative min-h-[180px] overflow-hidden rounded-[1.5rem] bg-black p-5 lg:rounded-[2.5rem] lg:p-8">
                <HlsVideoBg
                  src={HLS.locations}
                  videoClassName="left-1/2 top-1/2 h-auto w-auto min-h-full min-w-full max-w-none -translate-x-1/2 -translate-y-1/2 scale-150"
                />
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div className="flex items-start justify-between gap-3">
                    <span className="rounded-pill bg-background px-3 py-1 text-xs font-semibold text-foreground">
                      locations
                    </span>
                    <button
                      type="button"
                      aria-label="Explore locations"
                      onClick={() => scrollTo("#about")}
                      className="grid size-9 shrink-0 place-items-center rounded-pill bg-background text-foreground transition-transform hover:scale-110"
                    >
                      <ArrowRight className="size-4" />
                    </button>
                  </div>
                  <div className="pt-8">
                    <h3 className="text-lg font-semibold text-white lg:text-2xl">
                      United bio-entrepreneurs
                    </h3>
                    <p className="mt-1 text-xs text-white/80 lg:text-sm">
                      A global community across nine research hubs.
                    </p>
                  </div>
                </div>
              </article>

              {/* Card 3 — scientists */}
              <article className="relative min-h-[180px] overflow-hidden rounded-[1.5rem] bg-black p-5 lg:rounded-[2.5rem] lg:p-8">
                <HlsVideoBg
                  src={HLS.scientists}
                  videoClassName="left-1/2 top-1/2 h-auto w-auto min-h-full min-w-full max-w-none -translate-x-1/2 -translate-y-1/2 scale-[2.8]"
                />
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <span className="w-fit rounded-pill bg-background px-3 py-1 text-xs font-semibold text-foreground">
                    scientists
                  </span>
                  <div className="pt-8">
                    <p className="text-4xl font-bold leading-none text-white lg:text-7xl">
                      34
                    </p>
                    <p className="mt-2 text-xs text-white/80 lg:text-sm">
                      Domain experts in residence, on call for your venture.
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
