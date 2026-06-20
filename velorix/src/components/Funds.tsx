import { Reveal } from "./Reveal"
import { FUNDS } from "@/data"
import { Check } from "lucide-react"

export function Funds() {
  return (
    <section id="funds" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      <Reveal>
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold-400">Our funds</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-steel-100 sm:text-5xl">
            Choose your <span className="gold-text">exposure</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-steel-300">
            Three strategies, one discipline. All targets are net of fees and represent
            objectives, not guarantees.
          </p>
        </div>
      </Reveal>

      <div className="mt-14 grid items-start gap-6 lg:grid-cols-3">
        {FUNDS.map((f, i) => (
          <Reveal key={f.name} delay={i * 0.1}>
            <article
              className={`panel-3d stage lift relative flex h-full flex-col rounded-3xl p-7 ${
                f.accent ? "ring-2 ring-gold-500/50 lg:-translate-y-4 lg:scale-[1.03]" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold text-steel-100">{f.name}</h3>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                    f.accent
                      ? "gold-foil"
                      : "chip-3d text-steel-200"
                  }`}
                >
                  {f.tag}
                </span>
              </div>

              <div className="mt-6 flex items-end gap-1">
                <span className="font-display text-4xl font-extrabold gold-text">{f.target}</span>
                <span className="mb-1.5 text-sm text-steel-400">target net</span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="chip-3d rounded-xl px-3 py-2.5">
                  <p className="text-[10px] uppercase tracking-wider text-steel-400">Minimum</p>
                  <p className="font-display font-bold text-steel-100">{f.minimum}</p>
                </div>
                <div className="chip-3d rounded-xl px-3 py-2.5">
                  <p className="text-[10px] uppercase tracking-wider text-steel-400">Horizon</p>
                  <p className="font-display font-bold text-steel-100">{f.horizon}</p>
                </div>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {f.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-steel-200">
                    <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-gold-500/20">
                      <Check className="h-3 w-3 text-gold-400" strokeWidth={3} />
                    </span>
                    {feat}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`rake mt-7 inline-flex w-full items-center justify-center rounded-2xl px-5 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5 ${
                  f.accent ? "gold-foil" : "chip-3d text-steel-100"
                }`}
              >
                Request the deck
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
