import { motion } from "motion/react"
import { Globe2, Orbit } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { SectionLabel } from "@/components/SectionLabel"

export function Mission() {
  return (
    <section id="mission" className="relative py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <FadeUp>
          <SectionLabel index="01" title="MISSION BRIEF" />
          <h2 className="font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl lg:text-5xl">
            One console for the entire{" "}
            <span className="text-hud glow-text-soft">orbital domain</span>.
          </h2>
          <p className="mt-6 max-w-lg font-body text-base leading-relaxed text-ink-dim">
            CELESTIA fuses radar, optical, and downlink data into a single
            real-time picture. Whether you fly one cubesat or a constellation of
            hundreds, every track, burn, and packet lives in one place — rendered
            as a heads-up display built for operators, not spreadsheets.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line">
            {[
              { k: "UPTIME", v: "99.99%" },
              { k: "SENSOR PARTNERS", v: "37" },
              { k: "MEAN ALERT TIME", v: "< 800ms" },
              { k: "TRACKS / DAY", v: "4.1M" },
            ].map((s) => (
              <div key={s.k} className="hud-panel px-5 py-5">
                <div className="font-display text-2xl font-bold text-ink">
                  {s.v}
                </div>
                <div className="mt-1 font-mono text-[10px] tracking-[0.2em] text-ink-dim uppercase">
                  {s.k}
                </div>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* animated orbital schematic */}
        <FadeUp delay={0.15}>
          <div className="hud-panel hud-bracket scanlines chamfer-lg relative grid aspect-square place-items-center p-8">
            <div className="absolute left-4 top-4 font-mono text-[10px] tracking-[0.2em] text-ink-dim uppercase">
              FIG.01 // ORBITAL SCHEMATIC
            </div>
            <div className="absolute right-4 top-4 flex items-center gap-1.5 font-mono text-[10px] text-hud">
              <span className="size-1.5 rounded-full bg-hud anim-blink" /> LIVE
            </div>

            <div className="relative aspect-square w-[88%]">
              {/* central body */}
              <div className="absolute inset-0 m-auto size-20 rounded-full bg-[radial-gradient(circle_at_35%_30%,#0a84ff,#04070f_72%)] shadow-[0_0_40px_rgba(10,132,255,0.5)]">
                <Globe2 className="absolute inset-0 m-auto size-8 text-hud/70" />
              </div>

              {/* orbit rings + satellites */}
              {[
                { size: 55, dur: 14, rev: false },
                { size: 78, dur: 22, rev: true },
                { size: 100, dur: 32, rev: false },
              ].map((o, i) => (
                <div
                  key={i}
                  className="absolute inset-0 m-auto rounded-full border border-dashed border-hud/25"
                  style={{
                    width: `${o.size}%`,
                    height: `${o.size}%`,
                  }}
                >
                  <motion.div
                    className="absolute -top-1.5 left-1/2 -translate-x-1/2"
                    style={{ transformOrigin: "50% 50%" }}
                    animate={{ rotate: o.rev ? -360 : 360 }}
                    transition={{
                      duration: o.dur,
                      ease: "linear",
                      repeat: Infinity,
                    }}
                  >
                    <span className="block size-2.5 rotate-45 bg-hud shadow-[0_0_10px_#00f0ff]" />
                  </motion.div>
                </div>
              ))}

              {/* outer reticle ticks */}
              <div className="absolute inset-0 anim-spin-slow">
                <Orbit className="absolute inset-0 m-auto size-full text-hud/10" />
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
