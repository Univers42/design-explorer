import { TICKER } from "@/data"

export function Ticker() {
  const row = [...TICKER, ...TICKER]
  return (
    <div className="relative border-y border-steel-300/10 bg-navy-950/40 py-3.5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-navy-900 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-navy-900 to-transparent" />
      <div className="flex w-max animate-[marquee_38s_linear_infinite] gap-10 will-change-transform">
        {row.map((item, i) => (
          <div key={i} className="flex items-center gap-2.5 whitespace-nowrap">
            <item.icon className="h-4 w-4 text-gold-400" />
            <span className="text-sm font-medium text-steel-300">{item.text}</span>
            <span className="ml-6 h-1 w-1 rounded-full bg-gold-500/60" />
          </div>
        ))}
      </div>
      <style>{`@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </div>
  )
}
