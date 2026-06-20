import { motion } from "motion/react"
import { useRef } from "react"
import { useInView } from "motion/react"
import { Lock, ShieldCheck, KeyRound, FileCheck2 } from "lucide-react"
import { FadeUp } from "./FadeUp"

const seals = [
  { icon: ShieldCheck, label: "SOC 2 Type II" },
  { icon: Lock, label: "ISO 27001" },
  { icon: KeyRound, label: "Customer-managed keys" },
  { icon: FileCheck2, label: "GDPR · HIPAA ready" },
]

export function Security() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="security" className="relative py-24">
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-4 lg:grid-cols-2">
        <FadeUp>
          <span className="eyebrow">Security</span>
          <h2
            className="mt-3 font-normal leading-[1.05]"
            style={{ fontSize: "clamp(26px,3vw,42px)" }}
          >
            Sealed before it ever lands on disk.
          </h2>
          <p className="mt-4 max-w-lg text-muted">
            Encryption is not a tier — it is the floor. Every object is wrapped
            with AES-256 at rest and TLS 1.3 in flight, with short-lived,
            per-pool scoped credentials and policy-as-code enforcing least
            privilege by default.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3">
            {seals.map((s) => (
              <div
                key={s.label}
                className="layer-card elev-2 flex items-center gap-3 rounded-xl px-4 py-3"
              >
                <s.icon className="size-4 shrink-0 text-accent-2" />
                <span className="mono text-xs tracking-wide text-ink">{s.label}</span>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* layered, depth-stacked security visual */}
        <div ref={ref} className="relative mx-auto h-[360px] w-full max-w-md" style={{ perspective: 1200 }}>
          {[0, 1, 2, 3].map((layer) => (
            <motion.div
              key={layer}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: layer * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="layer-card absolute left-1/2 grid-overlay overflow-hidden rounded-2xl"
              style={{
                width: `${72 - layer * 6}%`,
                height: `${72 - layer * 6}%`,
                top: `${8 + layer * 8}%`,
                transform: `translateX(-50%)`,
                zIndex: layer + 1,
                boxShadow: `var(--elevation-${layer + 1})`,
                background:
                  layer === 3
                    ? "linear-gradient(160deg, rgba(255,216,121,0.22), rgba(234,208,154,0.06))"
                    : undefined,
              }}
            >
              {layer === 3 && (
                <div className="grid h-full place-items-center">
                  <span className="float-badge grid size-14 place-items-center rounded-2xl bg-accent-2 text-bg">
                    <Lock className="size-6" />
                  </span>
                </div>
              )}
              {layer < 3 && (
                <span className="mono absolute bottom-3 left-4 text-[10px] uppercase tracking-widest text-muted/70">
                  plane {layer + 1}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
