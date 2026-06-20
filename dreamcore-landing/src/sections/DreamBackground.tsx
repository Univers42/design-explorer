/**
 * Global liquid-glass dreamscape backdrop.
 * Morphing iridescent blobs over a deep #0a0608 base, plus a faint
 * star/grain veil. Fixed so every section floats over the same dream.
 */
export default function DreamBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      {/* base wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% -10%, #1a1024 0%, #0a0608 55%, #060409 100%)",
        }}
      />

      {/* morphing liquid blobs */}
      <div className="blob blob-lilac anim-morph absolute -left-[10%] -top-[12%] h-[55vw] w-[55vw] opacity-70" />
      <div className="blob blob-sky anim-morph-slow absolute -right-[14%] top-[18%] h-[48vw] w-[48vw] opacity-60" />
      <div className="blob blob-rose anim-morph absolute left-[8%] bottom-[-14%] h-[50vw] w-[50vw] opacity-55" />
      <div className="blob blob-mint anim-morph-slow absolute right-[6%] bottom-[6%] h-[34vw] w-[34vw] opacity-45" />
      <div className="blob blob-gold anim-morph absolute left-[42%] top-[40%] h-[30vw] w-[30vw] opacity-35" />

      {/* fine grain / star veil */}
      <div
        className="absolute inset-0 opacity-[0.18] mix-blend-screen"
        style={{
          backgroundImage:
            "radial-gradient(1px 1px at 20% 30%, #fff 50%, transparent 51%), radial-gradient(1px 1px at 70% 60%, #fff 50%, transparent 51%), radial-gradient(1px 1px at 40% 80%, #fff 50%, transparent 51%), radial-gradient(1px 1px at 85% 15%, #fff 50%, transparent 51%), radial-gradient(1px 1px at 10% 70%, #fff 50%, transparent 51%)",
          backgroundSize: "260px 260px, 320px 320px, 200px 200px, 380px 380px, 240px 240px",
        }}
      />

      {/* top + bottom vignette for legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,6,8,0.55) 0%, transparent 18%, transparent 82%, rgba(10,6,8,0.75) 100%)",
        }}
      />
    </div>
  )
}
