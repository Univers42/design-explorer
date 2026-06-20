import { useState } from "react"
import { Check } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { cn } from "@/lib/utils"

type Role = "engineering" | "security" | "operations"

const ROLE_LABEL: Record<Role, string> = {
  engineering: "for engineering",
  security: "for security",
  operations: "for operations",
}

const CONTENT: Record<
  Role,
  { headline: string; body: string; points: string[] }
> = {
  engineering: {
    headline: "ship encrypted by default.",
    body: "Drop the SDK in and every upload, transfer and webhook is sealed without a single config flag. No key management to build, no compliance code to maintain.",
    points: [
      "Typed SDKs for Node, Go, Rust & Python",
      "Client-side encryption in ~6 lines",
      "Signed, replay-proof webhooks",
      "Local emulator for CI",
    ],
  },
  security: {
    headline: "prove control, not promises.",
    body: "Map every access to a hardware identity and a tamper-evident log. Export evidence for SOC 2, ISO 27001 and GDPR straight from the console.",
    points: [
      "Hardware-bound passkeys & attestation",
      "Immutable, exportable audit trail",
      "Real-time exfiltration alerts",
      "Customer-managed encryption keys",
    ],
  },
  operations: {
    headline: "run it without surprises.",
    body: "Set retention windows, geo-fences and least-privilege sharing rules once. guardnet enforces them at the edge and reports on drift automatically.",
    points: [
      "Policy templates by region",
      "Automated retention & legal hold",
      "Granular, expiring share links",
      "99.99% uptime SLA",
    ],
  },
}

export function Offerings() {
  const [role, setRole] = useState<Role>("engineering")
  const data = CONTENT[role]

  return (
    <section id="offerings" className="scroll-mt-24 px-5 py-24 sm:px-6 md:px-10">
      <FadeUp className="mx-auto max-w-3xl text-center">
        <span className="text-xs tracking-[0.25em] text-white/50 uppercase">
          offerings
        </span>
        <h2 className="hero-title font-display mt-4 text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl">
          built for the people who carry the risk.
        </h2>
      </FadeUp>

      <div className="mx-auto mt-10 max-w-5xl">
        {/* Role selector */}
        <div
          role="tablist"
          aria-label="Choose your role"
          className="mx-auto flex w-full max-w-md items-center rounded-full border border-white/10 bg-card p-1"
        >
          {(Object.keys(ROLE_LABEL) as Role[]).map((r) => (
            <button
              key={r}
              role="tab"
              aria-selected={role === r}
              onClick={() => setRole(r)}
              className={cn(
                "flex-1 cursor-pointer rounded-full px-3 py-2.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none sm:text-sm",
                role === r
                  ? "bg-white text-black"
                  : "text-white/60 hover:text-white"
              )}
            >
              {ROLE_LABEL[r].replace("for ", "")}
            </button>
          ))}
        </div>

        {/* Panel */}
        <FadeUp key={role} className="mt-8">
          <div className="grid gap-8 rounded-3xl border border-white/10 bg-card p-8 md:grid-cols-2 md:p-12">
            <div>
              <span className="text-xs tracking-[0.2em] text-signal uppercase">
                {ROLE_LABEL[role]}
              </span>
              <h3 className="hero-title font-display mt-4 text-3xl font-medium tracking-tight text-white sm:text-4xl">
                {data.headline}
              </h3>
              <p className="mt-5 text-base font-light leading-relaxed text-white/65">
                {data.body}
              </p>
            </div>
            <ul className="grid content-center gap-3">
              {data.points.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-signal/15 text-signal">
                    <Check className="size-3.5" />
                  </span>
                  <span className="text-sm font-light text-white/80">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
