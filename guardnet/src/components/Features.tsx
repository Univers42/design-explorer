import {
  Lock,
  Network,
  Eye,
  Fingerprint,
  ServerCog,
  Activity,
} from "lucide-react"
import { FadeUp } from "@/components/FadeUp"

const FEATURES = [
  {
    icon: Lock,
    title: "end-to-end vaulting",
    body: "Files are encrypted on the device with AES-256-GCM before a single byte leaves it. Keys are derived client-side and never escrowed.",
  },
  {
    icon: Network,
    title: "private mesh transport",
    body: "Traffic rides a self-healing overlay network — no exit nodes, no metadata trails, no single point an adversary can sit on.",
  },
  {
    icon: Eye,
    title: "zero-knowledge access",
    body: "We hold ciphertext and nothing else. Even under subpoena there is nothing readable to hand over.",
  },
  {
    icon: Fingerprint,
    title: "hardware-bound identity",
    body: "Passkeys and device attestation replace passwords, so a stolen credential is useless without the physical key.",
  },
  {
    icon: ServerCog,
    title: "policy at the edge",
    body: "Geo-fencing, retention windows and least-privilege sharing rules are enforced before data is ever stored.",
  },
  {
    icon: Activity,
    title: "live threat telemetry",
    body: "Anomaly scoring on every session surfaces exfiltration attempts in real time, with a tamper-evident audit log.",
  },
]

export function Features() {
  return (
    <section id="products" className="scroll-mt-24 px-5 py-24 sm:px-6 md:px-10">
      <FadeUp className="mx-auto max-w-3xl text-center">
        <span className="text-xs tracking-[0.25em] text-white/50 uppercase">
          products
        </span>
        <h2 className="hero-title font-display mt-4 text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl">
          protection that is invisible until you need it.
        </h2>
        <p className="mt-5 text-base font-light text-white/65">
          Six layers working as one — so your team ships fast and your data
          never wanders.
        </p>
      </FadeUp>

      <div className="mx-auto mt-14 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => {
          const Icon = f.icon
          return (
            <FadeUp key={f.title} delay={i * 0.06}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-card p-6 transition-colors hover:border-white/25">
                <div className="gn-grid pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative">
                  <div className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-signal">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-medium text-white">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-white/60">
                    {f.body}
                  </p>
                </div>
              </div>
            </FadeUp>
          )
        })}
      </div>
    </section>
  )
}
