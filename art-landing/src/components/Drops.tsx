import { Upload, Coins, Megaphone, Wand2 } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { Marquee } from "@/components/Marquee"

const features = [
  {
    Icon: Upload,
    title: "DROP IN SECONDS",
    body: "drag, dump, done. upload unlimited pixels, set a price in $ or ETH, and your work hits the feral feed instantly.",
    bg: "var(--color-chaos-green)",
    rot: -2,
  },
  {
    Icon: Coins,
    title: "KEEP YOUR BAG",
    body: "0% cut on your first ten sales, flat 8% after. card, wallet or chain — no surprise gas, no hidden fees, no nonsense.",
    bg: "var(--color-chaos-yellow)",
    rot: 2,
  },
  {
    Icon: Megaphone,
    title: "BUILT-IN HYPE",
    body: "auto-marquee bios, drop schedulers, hype timers + a front page engineered to be impossible to scroll past.",
    bg: "var(--color-chaos-cyan)",
    rot: -1,
  },
  {
    Icon: Wand2,
    title: "MAKE IT LOUDER",
    body: "sticker packs, glitch banners, custom cursors, clashing skins. if it makes a minimalist nervous, we shipped it.",
    bg: "var(--color-chaos-pink)",
    rot: 1,
  },
]

export function Drops() {
  return (
    <section id="drops" className="relative bg-ink py-20 text-paper">
      <div className="mb-10 border-y-[3px] border-chaos-green bg-chaos-purple py-3 text-paper">
        <Marquee items={["WHY ARTCORE", "MORE IS MORE", "SHIP THE NOISE", "0% BORING"]} reverse sep="★" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <FadeUp>
          <h2 className="mb-3 font-black text-5xl uppercase leading-none tracking-tighter text-paper sm:text-7xl">
            tools that
            <span className="font-shade ml-3 block text-chaos-yellow sm:inline">slap</span>
          </h2>
          <p className="mb-12 max-w-xl font-mono text-base font-bold text-paper/70">
            everything a chronically-online artist needs to sell out — wrapped in a UI
            that refuses to behave.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {features.map((f, i) => (
            <FadeUp key={f.title} delay={i * 0.06} rotate={f.rot}>
              <div
                className="group flex h-full gap-4 border-[3px] border-ink p-6 text-ink shadow-hard-cyan transition-transform hover:-translate-y-[3px]"
                style={{ background: f.bg }}
              >
                <span className="grid size-14 shrink-0 place-items-center border-[3px] border-ink bg-paper shadow-hard transition-transform group-hover:rotate-12">
                  <f.Icon className="size-7" />
                </span>
                <div>
                  <h3 className="font-black text-2xl uppercase tracking-tight">{f.title}</h3>
                  <p className="mt-1 font-mono text-sm font-bold leading-relaxed">{f.body}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
