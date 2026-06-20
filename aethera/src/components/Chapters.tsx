import { Reveal } from "@/components/Reveal"

/**
 * THE SIGNATURE PIECE — a CSS-perspective parallax scrollport.
 * A single scroll container has `perspective: 8px`; inner layers are pushed
 * back in Z (translateZ) and scaled, so they scroll at different speeds and
 * compose true GPU depth parallax with zero scroll-jank JS. Each panel is a
 * full-screen "chapter" with its own palette, building intensity (paper ->
 * umber dusk -> burnt amber -> the eternal black), exactly as the
 * Parallax-Storytelling style prescribes.
 */

type Chapter = {
  index: string
  kicker: string
  title: string
  body: string
  bg: string // base panel colour
  far: string // far-depth gradient
  near: string // near-depth accent
  ink: string
  muted: string
}

const CHAPTERS: Chapter[] = [
  {
    index: "01",
    kicker: "Chapter I — The Silence",
    title: "We begin where the noise ends.",
    body: "Every project opens in stillness. We listen first — to your craft, your people, the quiet ambition under the brief — before a single pixel moves.",
    bg: "#161310",
    far: "radial-gradient(70% 60% at 20% 20%, rgba(184,116,58,0.22), rgba(0,0,0,0) 60%)",
    near: "rgba(184,116,58,0.9)",
    ink: "#f3ede2",
    muted: "#a89a86",
  },
  {
    index: "02",
    kicker: "Chapter II — The Journey",
    title: "Then we descend into the work.",
    body: "Strategy, motion, code and craft move as one current. We prototype in the open, iterate in daylight, and let the story find its own depth.",
    bg: "#2c1810",
    far: "radial-gradient(70% 60% at 80% 30%, rgba(214,140,72,0.3), rgba(0,0,0,0) 60%)",
    near: "rgba(214,140,72,0.95)",
    ink: "#f7ece0",
    muted: "#c2a98a",
  },
  {
    index: "03",
    kicker: "Chapter III — The Eternal",
    title: "And build something that lasts.",
    body: "Launch is not the end — it is the first breath. We hand you a living system: durable, considered, and quietly yours for the long arc ahead.",
    bg: "#0a0807",
    far: "radial-gradient(80% 70% at 50% 90%, rgba(184,116,58,0.26), rgba(0,0,0,0) 60%)",
    near: "rgba(184,116,58,1)",
    ink: "#f6f4ef",
    muted: "#9a9082",
  },
]

export function Chapters() {
  return (
    <section
      id="studio"
      aria-label="The studio's story, told in parallax chapters"
      className="parallax-root grain relative bg-[#0a0807]"
    >
      {CHAPTERS.map((c, i) => (
        <div
          key={c.index}
          className="relative h-screen w-full"
          style={{ backgroundColor: c.bg, transformStyle: "preserve-3d" }}
        >
          {/* FAR depth layer — slowest */}
          <div
            aria-hidden
            className="parallax-layer depth-back"
            style={{ background: c.far }}
          />
          {/* MID depth layer — oversized chapter numeral drifting behind text */}
          <div
            aria-hidden
            className="parallax-layer depth-mid flex items-center justify-center"
          >
            <span
              className="select-none font-serif leading-none"
              style={{
                fontSize: "44vh",
                color: "rgba(255,255,255,0.045)",
              }}
            >
              {c.index}
            </span>
          </div>
          {/* BASE content layer — full speed */}
          <div className="parallax-layer depth-base flex items-center">
            <div className="mx-auto w-full max-w-4xl px-6 sm:px-10">
              <Reveal>
                <span
                  className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em]"
                  style={{ color: c.near }}
                >
                  <span
                    className="h-px w-10"
                    style={{ backgroundColor: c.near }}
                  />
                  {c.kicker}
                </span>
              </Reveal>
              <Reveal delay={0.08}>
                <h2
                  className="mt-6 font-serif text-4xl tracking-display sm:text-6xl md:text-7xl"
                  style={{ color: c.ink, lineHeight: 1.0 }}
                >
                  {c.title}
                </h2>
              </Reveal>
              <Reveal delay={0.16}>
                <p
                  className="mt-6 max-w-xl text-base leading-relaxed sm:text-lg"
                  style={{ color: c.muted }}
                >
                  {c.body}
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <div
                  className="mt-10 text-sm tracking-[0.2em]"
                  style={{ color: c.muted }}
                >
                  {c.index} / 0{CHAPTERS.length}
                </div>
              </Reveal>
            </div>
          </div>

          {/* vignette to seat each chapter cinematically */}
          {i === CHAPTERS.length - 1 ? null : null}
          <div
            aria-hidden
            className="vignette pointer-events-none absolute inset-0 z-[3]"
          />
        </div>
      ))}
    </section>
  )
}
