import { Check, Minus } from "lucide-react"
import { Reveal } from "./Reveal"
import { comparisonRows } from "@/data"
import { cn } from "@/lib/utils"

/* Comparison table — explicit Feature-Rich Showcase technique. */
export function Comparison() {
  const cols = ["Convix", "Legacy suite", "Spreadsheets"] as const
  return (
    <section className="bg-[#ededed] py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2
              className="text-balance text-neutral-900"
              style={{
                fontSize: "clamp(26px, 4.5vw, 42px)",
                lineHeight: 1.1,
                fontWeight: 500,
                letterSpacing: "-0.02em",
              }}
            >
              Why agencies switch to{" "}
              <span className="font-serif-italic">Convix</span>
            </h2>
            <p className="mt-4 text-[15px] text-neutral-600">
              One subscription instead of four tools, three logins and a wall of
              spreadsheets.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-12 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
            {/* header */}
            <div className="grid grid-cols-[1.6fr_repeat(3,1fr)] border-b border-neutral-200 bg-[#f7f5f1]">
              <div className="p-4 text-[13px] font-medium text-neutral-500">
                Capability
              </div>
              {cols.map((c, i) => (
                <div
                  key={c}
                  className={cn(
                    "p-4 text-center text-[13px] font-semibold",
                    i === 0 ? "text-[#ef4d23]" : "text-neutral-600"
                  )}
                >
                  {c}
                </div>
              ))}
            </div>

            {/* rows */}
            {comparisonRows.map((row, ri) => (
              <div
                key={row.label}
                className={cn(
                  "grid grid-cols-[1.6fr_repeat(3,1fr)] items-center border-b border-neutral-100 last:border-b-0",
                  ri % 2 === 1 && "bg-[#faf9f7]"
                )}
              >
                <div className="p-4 text-[14px] text-neutral-800">
                  {row.label}
                </div>
                {[row.convix, row.legacy, row.manual].map((on, ci) => (
                  <div key={ci} className="flex justify-center p-4">
                    {on ? (
                      <span
                        className={cn(
                          "flex h-6 w-6 items-center justify-center rounded-full",
                          ci === 0
                            ? "bg-[#ef4d23] text-white"
                            : "bg-emerald-50 text-emerald-600"
                        )}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    ) : (
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
                        <Minus className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
