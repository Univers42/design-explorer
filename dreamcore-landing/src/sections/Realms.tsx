import { useState } from "react"
import { motion } from "motion/react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { dreamCards } from "@/data"
import { cn } from "@/lib/utils"

export default function Realms() {
  const [active, setActive] = useState(0)
  const n = dreamCards.length

  const step = (dir: number) => setActive((a) => (a + dir + n) % n)

  return (
    <section id="realms" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <span className="text-xs tracking-[0.25em] text-muted-foreground uppercase">
            The nine realms
          </span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
            Drift the <span className="text-iri">arc of dreams</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Each realm is a pane of living glass. Glide between them and watch the
            world refract.
          </p>
        </div>

        {/* arc carousel */}
        <div className="relative flex items-center justify-center" style={{ perspective: "1400px" }}>
          <div className="relative h-[420px] w-full max-w-4xl">
            {dreamCards.map((card, i) => {
              let offset = i - active
              if (offset > n / 2) offset -= n
              if (offset < -n / 2) offset += n
              const abs = Math.abs(offset)
              const hidden = abs > 2
              return (
                <button
                  key={card.title}
                  onClick={() => setActive(i)}
                  aria-label={`Show ${card.title}`}
                  className={cn(
                    "absolute left-1/2 top-1/2 h-[380px] w-[280px] cursor-pointer rounded-[2rem] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none",
                    hidden && "pointer-events-none"
                  )}
                  style={{
                    transform: `translate(-50%, -50%) translateX(${offset * 180}px) translateY(${abs * 26}px) rotateY(${offset * -18}deg) scale(${1 - abs * 0.12})`,
                    zIndex: 20 - abs,
                    opacity: hidden ? 0 : 1 - abs * 0.22,
                  }}
                >
                  <div className="iri-edge glass-strong glass-sheen flex h-full w-full flex-col justify-end overflow-hidden rounded-[2rem] p-6 text-left">
                    {/* tinted liquid wash */}
                    <div
                      className="absolute inset-0 -z-10"
                      style={{
                        background: `radial-gradient(120% 80% at 50% 0%, ${card.color}55, transparent 65%)`,
                      }}
                    />
                    <div
                      className="anim-morph absolute -right-6 -top-6 h-32 w-32 rounded-full opacity-60 blur-2xl"
                      style={{ background: card.color }}
                    />
                    <span className="mb-2 inline-flex w-fit rounded-full bg-white/10 px-3 py-1 text-[10px] tracking-[0.18em] text-foreground/80 uppercase">
                      Realm {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-serif text-3xl text-foreground">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/75">
                      {card.desc}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* controls */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            onClick={() => step(-1)}
            aria-label="Previous realm"
            className="glass iri-edge grid h-12 w-12 cursor-pointer place-items-center rounded-full text-foreground transition-transform duration-300 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2">
            {dreamCards.map((c, i) => (
              <button
                key={c.title}
                onClick={() => setActive(i)}
                aria-label={`Go to ${c.title}`}
                className={cn(
                  "h-2.5 cursor-pointer rounded-full transition-all duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  i === active ? "w-7" : "w-2.5 opacity-50 hover:opacity-80"
                )}
                style={{ background: c.color }}
              />
            ))}
          </div>

          <button
            onClick={() => step(1)}
            aria-label="Next realm"
            className="glass iri-edge grid h-12 w-12 cursor-pointer place-items-center rounded-full text-foreground transition-transform duration-300 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <motion.p
          key={active}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-6 text-center font-serif text-xl text-iri"
        >
          {dreamCards[active].title}
        </motion.p>
      </div>
    </section>
  )
}
