import { motion } from "motion/react"
import { PixelSprite } from "./PixelSprite"

const float = (delay: number) => ({
  initial: { y: 0 },
  animate: { y: [0, -10, 0] },
  transition: {
    duration: 1.1,
    repeat: Infinity,
    ease: "easeInOut" as const,
    delay,
  },
})

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b-4 border-ink"
    >
      {/* layered pixel sky */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, #1a0b3e 0%, #2a1060 45%, #4a1b6e 75%, #7a2a52 100%)",
        }}
      />
      {/* pixel sun */}
      <div
        aria-hidden
        className="absolute left-1/2 top-24 -z-10 size-56 -translate-x-1/2 sm:size-72"
        style={{
          background:
            "repeating-linear-gradient(180deg, #ffd23f 0 14px, transparent 14px 22px)",
          maskImage: "radial-gradient(circle at center, #000 60%, transparent 62%)",
          WebkitMaskImage:
            "radial-gradient(circle at center, #000 60%, transparent 62%)",
          opacity: 0.9,
        }}
      />
      {/* faint moving star grid */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 animate-[scan_7s_linear_infinite] opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(#fdf6e3 1px, transparent 1px), radial-gradient(#29e7ff 1px, transparent 1px)",
          backgroundSize: "60px 60px, 90px 90px",
          backgroundPosition: "0 0, 30px 40px",
        }}
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-24 pt-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:pt-24">
        {/* copy column */}
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 border-4 border-ink bg-night px-3 py-2 font-pixel text-[9px] uppercase text-lime pix-shadow">
            <PixelSprite name="star" size={2} title="star" />
            Retro Pixel Creative Studio
          </span>

          <h1 className="mt-7 font-pixel text-3xl leading-[1.5] text-paper pix-text-shadow sm:text-4xl lg:text-5xl lg:leading-[1.45]">
            <span className="block text-magenta pix-text-shadow-cyan">PRESS</span>
            <span className="block">START ON</span>
            <span className="block text-cyan pix-text-shadow-mag">YOUR WORLD</span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl font-terminal text-2xl leading-snug text-[#d9cffa] lg:mx-0">
            SHAMONI builds 8-bit games, sprite kits, chiptunes and arcade-grade
            brand worlds. Hand-pixeled, grid-snapped, dangerously nostalgic.
          </p>

          <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
            <a
              href="#contact"
              className="pix-btn inline-flex cursor-pointer items-center gap-3 border-4 border-ink bg-magenta px-7 py-4 font-pixel text-xs uppercase text-ink pix-shadow-lg hover:bg-[#ff5aa3]"
            >
              <span className="animate-[coin_0.6s_steps(8,end)_infinite]">
                <PixelSprite name="coin" size={3} title="coin" />
              </span>
              Insert Coin
            </a>
            <a
              href="#gallery"
              className="pix-btn inline-flex cursor-pointer items-center border-4 border-ink bg-night px-7 py-4 font-pixel text-xs uppercase text-cyan pix-shadow hover:bg-dusk"
            >
              View Gallery
            </a>
          </div>

          <p className="mt-6 font-pixel text-[10px] uppercase text-gold">
            <span className="blink">▶</span> Press start{" "}
            <span className="text-[#9a8fc0]">— 1 credit · 1 player</span>
          </p>
        </div>

        {/* CRT "screen" showpiece */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="border-[6px] border-ink bg-[#0d0626] p-5 pix-shadow-lg">
            {/* screen bezel label */}
            <div className="mb-4 flex items-center justify-between border-b-4 border-ink pb-3">
              <span className="font-pixel text-[9px] text-lime">SHAMONI-64</span>
              <span className="flex gap-1.5">
                <PixelSprite name="heart" size={3} title="life" />
                <PixelSprite name="heart" size={3} title="life" />
                <PixelSprite name="heart" size={3} title="life" />
              </span>
            </div>

            {/* the playfield */}
            <div className="relative flex h-64 items-end justify-center overflow-hidden border-4 border-ink bg-gradient-to-b from-[#160a35] to-[#2a1060]">
              {/* floating enemies */}
              <motion.div {...float(0)} className="absolute left-6 top-6">
                <PixelSprite name="ghost" size={5} title="enemy" />
              </motion.div>
              <motion.div {...float(0.4)} className="absolute right-8 top-10">
                <span className="animate-[coin_0.6s_steps(8,end)_infinite] inline-block">
                  <PixelSprite name="coin" size={4} title="coin" />
                </span>
              </motion.div>
              <motion.div {...float(0.7)} className="absolute right-16 top-24">
                <PixelSprite name="star" size={4} title="star" />
              </motion.div>

              {/* ground */}
              <div
                aria-hidden
                className="absolute bottom-0 left-0 right-0 h-10"
                style={{
                  background:
                    "repeating-linear-gradient(90deg, #3a1d7a 0 16px, #241252 16px 32px)",
                  borderTop: "4px solid #08030f",
                }}
              />
              {/* hero standing on ground */}
              <motion.div
                {...float(0.2)}
                className="relative z-10 mb-9"
              >
                <PixelSprite name="hero" size={7} title="Shamoni hero sprite" />
              </motion.div>
            </div>

            {/* HUD */}
            <div className="mt-4 flex items-center justify-between font-pixel text-[9px]">
              <span className="text-cyan">SCORE 016000</span>
              <span className="text-gold">
                LV-01 <span className="blink">_</span>
              </span>
            </div>
          </div>

          {/* coin slot caption */}
          <div className="mt-5 border-4 border-ink bg-night px-4 py-2 text-center font-pixel text-[8px] uppercase text-[#9a8fc0] pix-shadow">
            ◀ Insert coin to continue ▶
          </div>
        </div>
      </div>
    </section>
  )
}
