import {
  ShieldCheck,
  Snowflake,
  FileCheck,
  Fingerprint,
  BadgeCheck,
  Building2,
} from "lucide-react"
import { Reveal } from "@/components/Reveal"
import type { LucideIcon } from "lucide-react"

type Item = { icon: LucideIcon; title: string; desc: string }

const items: Item[] = [
  {
    icon: Snowflake,
    title: "95% cold storage",
    desc: "Offline, geographically distributed vaults with MPC signing.",
  },
  {
    icon: FileCheck,
    title: "Proof of Reserves",
    desc: "Monthly third-party attestations, verifiable on-chain.",
  },
  {
    icon: BadgeCheck,
    title: "SOC 2 · ISO 27001",
    desc: "Independently audited security and operational controls.",
  },
  {
    icon: Fingerprint,
    title: "Passkeys & 2FA",
    desc: "Phishing-resistant sign-in with hardware-key support.",
  },
  {
    icon: Building2,
    title: "Regulated entity",
    desc: "Licensed money transmitter with FDIC-insured cash partners.",
  },
  {
    icon: ShieldCheck,
    title: "$250M insurance",
    desc: "Crime and custody coverage on hot-wallet balances.",
  },
]

export function Security() {
  return (
    <section
      id="security"
      className="relative overflow-hidden border-y border-border/70 bg-secondary/20 py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/40 to-transparent"
      />
      <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Security first
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Trust, but verify
          </h2>
          <p className="mt-4 max-w-md text-muted-foreground">
            We hold ourselves to institutional standards and publish the proof.
            Your assets stay yours — segregated, insured and auditable at any time.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full border border-border bg-card px-4 py-2 font-mono text-xs text-muted-foreground">
              SOC 2 Type II
            </span>
            <span className="rounded-full border border-border bg-card px-4 py-2 font-mono text-xs text-muted-foreground">
              ISO 27001
            </span>
            <span className="rounded-full border border-border bg-card px-4 py-2 font-mono text-xs text-muted-foreground">
              PCI DSS
            </span>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((it, i) => (
            <Reveal
              key={it.title}
              delay={(i % 2) * 80}
              className="flex gap-4 rounded-xl border border-border bg-card/70 p-5"
            >
              <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                <it.icon className="size-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold">{it.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{it.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
