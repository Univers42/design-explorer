import { FadeUp } from "./FadeUp"
import {
  ShieldCheck,
  GitBranch,
  Globe,
  CheckCircle2,
  AlertTriangle,
  Copy,
} from "lucide-react"

const ITEMS = [
  {
    site: "github.com",
    user: "ada@vault.dev",
    icon: GitBranch,
    strength: "Strong",
    ok: true,
  },
  {
    site: "vercel.com",
    user: "ada@vault.dev",
    icon: ShieldCheck,
    strength: "Strong",
    ok: true,
  },
  {
    site: "google.com",
    user: "ada.lovelace",
    icon: Globe,
    strength: "Reused",
    ok: false,
  },
]

export function Showcase() {
  return (
    <section id="news" className="relative overflow-hidden bg-black py-24 sm:py-32">
      <div className="grid-oled absolute inset-0 opacity-30" />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <FadeUp>
          <p className="mono text-xs uppercase tracking-[0.22em] text-neon-cyan glow-cyan">
            // Live vault
          </p>
          <h2 className="mt-4 text-[clamp(1.8rem,4.5vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-ink">
            Your whole digital life, on one black pane of glass.
          </h2>
          <p className="mt-4 max-w-md text-ink-mute">
            Health scores, breach alerts, and one-tap autofill — all rendered in
            true black so nothing distracts and nothing leaks. Weak or reused
            credentials surface instantly in neon.
          </p>
          <ul className="mt-7 space-y-3 text-sm">
            {[
              "Real-time password health scoring",
              "Instant dark-web breach alerts",
              "Copy-once clipboard that auto-clears in 30s",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3 text-ink-soft">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-neon-green" />
                {t}
              </li>
            ))}
          </ul>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[28px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(43,255,136,0.14),transparent_70%)] blur-xl" />
            <div className="surface-elevated edge-top relative overflow-hidden rounded-[22px] p-5 shadow-oled">
              <div className="flex items-center justify-between border-b border-oled-line pb-4">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-neon-green" />
                  <span className="text-sm font-semibold text-ink">
                    VaultShield
                  </span>
                </div>
                <div className="mono flex items-center gap-2 rounded-full border border-oled-line bg-oled-800 px-3 py-1 text-[11px] text-neon-green">
                  <span className="h-1.5 w-1.5 rounded-full bg-neon-green pulse" />
                  Health 92
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                {ITEMS.map((it) => (
                  <div
                    key={it.site}
                    className="group flex items-center gap-3 rounded-xl border border-oled-line bg-oled-800 p-3 transition-colors hover:border-ink-faint"
                  >
                    <div className="grid h-10 w-10 place-items-center rounded-lg bg-oled-700 text-ink-soft">
                      <it.icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink">
                        {it.site}
                      </p>
                      <p className="mono truncate text-xs text-ink-faint">
                        {it.user} · ••••••••••
                      </p>
                    </div>
                    {it.ok ? (
                      <span className="flex items-center gap-1.5 rounded-full bg-neon-green/10 px-2.5 py-1 text-[11px] font-medium text-neon-green">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {it.strength}
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 rounded-full bg-neon-gold/10 px-2.5 py-1 text-[11px] font-medium text-neon-gold">
                        <AlertTriangle className="h-3.5 w-3.5" />
                        {it.strength}
                      </span>
                    )}
                    <Copy className="h-4 w-4 text-ink-faint transition-colors group-hover:text-neon-cyan" />
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl border border-neon-gold/30 bg-neon-gold/5 p-3">
                <div className="flex items-center gap-2.5 text-sm text-neon-gold">
                  <AlertTriangle className="h-4 w-4" />
                  1 reused password found
                </div>
                <button className="rounded-full bg-neon-gold px-3 py-1 text-xs font-semibold text-black">
                  Fix now
                </button>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
