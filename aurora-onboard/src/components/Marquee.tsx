const ITEMS = [
  "✦ INSTANT BOOT",
  "✦ EDGE EVERYWHERE",
  "✦ REALTIME SYNC",
  "✦ CHROME SKINS",
  "✦ SSO + 2FA",
  "✦ ZERO FRICTION",
  "✦ SMART PRESETS",
  "✦ 30+ REGIONS",
]

export function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-y2k-ink2/60 py-3">
      <div className="marquee flex w-max items-center gap-8 whitespace-nowrap">
        {[...ITEMS, ...ITEMS].map((t, i) => (
          <span
            key={i}
            className="font-display text-sm font-bold uppercase tracking-[0.22em] text-y2k-lilac/70"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
