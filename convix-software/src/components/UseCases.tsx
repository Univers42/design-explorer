import { Check } from "lucide-react"
import { Reveal } from "./Reveal"
import { useCases } from "@/data"
import { cn } from "@/lib/utils"

/* Use cases / benefits — alternating split sections (Feature-Rich Showcase:
   "alternating sections" + "problem-solution pairs"). */
export function UseCases() {
  return (
    <section id="about" className="bg-[#ededed] py-20 sm:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-20 px-4 sm:gap-28">
        {useCases.map((uc, i) => {
          const Icon = uc.icon
          const flip = i % 2 === 1
          return (
            <Reveal key={uc.title}>
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                {/* copy */}
                <div className={cn(flip && "lg:order-2")}>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#0b0f1a] px-3 py-1 text-[12px] font-medium text-white">
                    {uc.kicker}
                  </span>
                  <h3
                    className="mt-5 text-balance text-neutral-900"
                    style={{
                      fontSize: "clamp(24px, 4vw, 38px)",
                      lineHeight: 1.1,
                      fontWeight: 500,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {uc.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-neutral-600 sm:text-[16px]">
                    {uc.desc}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {uc.points.map((p) => (
                      <li key={p} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ef4d23] text-white">
                          <Check className="h-3 w-3" />
                        </span>
                        <span className="text-[14px] text-neutral-700">{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* visual */}
                <div className={cn(flip && "lg:order-1")}>
                  <div className="feature-card overflow-hidden rounded-3xl border border-neutral-200 bg-[#f5f2ee] p-6 sm:p-8">
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ef4d23] text-white">
                        <Icon className="h-6 w-6" />
                      </span>
                      <div className="leading-tight">
                        <p className="text-[13px] font-semibold text-neutral-900">
                          Convix Workspace
                        </p>
                        <p className="text-[12px] text-neutral-500">
                          Live preview
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 space-y-3">
                      {[0, 1, 2].map((r) => (
                        <div
                          key={r}
                          className="flex items-center justify-between rounded-xl bg-white p-3 shadow-sm"
                        >
                          <div className="flex items-center gap-3">
                            <span className="h-8 w-8 rounded-full bg-gradient-to-br from-[#ef4d23] to-[#f59e0b]" />
                            <div>
                              <div className="h-2.5 w-28 rounded-full bg-neutral-200" />
                              <div className="mt-1.5 h-2 w-16 rounded-full bg-neutral-100" />
                            </div>
                          </div>
                          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-600">
                            Live
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-3">
                      {["Reach", "AVE", "SoV"].map((m, k) => (
                        <div
                          key={m}
                          className="rounded-xl bg-white p-3 text-center shadow-sm"
                        >
                          <p className="text-[16px] font-semibold text-neutral-900">
                            {["4.2M", "$310K", "34%"][k]}
                          </p>
                          <p className="text-[11px] text-neutral-500">{m}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
