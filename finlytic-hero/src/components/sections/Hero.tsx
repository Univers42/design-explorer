import { useRef, useState } from "react"
import { ArrowDown, PlayCircle, Quote } from "lucide-react"

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="top"
      className="vignette relative isolate min-h-screen overflow-hidden"
    >
      {/* ---- Background video, anchored bottom, scaled 120%, sepia-tinted ---- */}
      <div className="absolute inset-0 -z-10">
        <video
          ref={videoRef}
          className="sepia-tint absolute left-1/2 top-1/2 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 object-cover object-bottom opacity-70"
          autoPlay
          loop
          muted
          playsInline
          poster=""
          onPlaying={() => setPlaying(true)}
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        {/* mahogany wash so it always reads scholarly even before/without video */}
        <div
          className={
            "absolute inset-0 transition-opacity duration-1000 " +
            (playing ? "opacity-100" : "opacity-100")
          }
          style={{
            background:
              "linear-gradient(180deg, rgba(28,23,20,0.82) 0%, rgba(28,23,20,0.6) 38%, rgba(28,23,20,0.92) 100%)",
          }}
        />
        {/* candle-warm glow behind the headline */}
        <div className="candle absolute left-1/2 top-[26%] -z-0 h-72 w-[46rem] max-w-[90vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(201,169,98,0.22),transparent)] blur-2xl" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 pb-24 pt-40 text-center sm:px-8">
        {/* Wax-seal eyebrow */}
        <div className="rise mb-8 flex items-center gap-3">
          <span className="wax-seal flex h-12 w-12 items-center justify-center rounded-full text-[0.62rem] font-semibold leading-none">
            AI
          </span>
          <span className="overline">Anno · The Finlytic Agent</span>
        </div>

        {/* Display headline — Cormorant Garamond, brass + italic */}
        <h1
          className="rise font-heading text-[clamp(2.9rem,8vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.01em] text-[var(--fg)]"
          style={{ animationDelay: "120ms" }}
        >
          <span className="engraved block">Automate the repetitive.</span>
          <span className="brass-text block italic">Devote yourself to growth.</span>
        </h1>

        {/* Ornate brass divider */}
        <div className="rise brass-rule my-9 w-full max-w-xl" style={{ animationDelay: "220ms" }}>
          <span className="font-label text-sm tracking-[0.4em]">❧</span>
        </div>

        {/* Subtitle with drop cap */}
        <p
          className="rise dropcap mx-auto max-w-2xl text-left font-body text-lg leading-relaxed text-[var(--fg)]/90 sm:text-center"
          style={{ animationDelay: "300ms" }}
        >
          The next-generation AI agent that conducts lead generation, customer
          support and data entry with the diligence of a research fellow — so
          you may turn your attention to the work that compounds.
        </p>

        {/* CTAs */}
        <div
          className="rise mt-11 flex flex-col items-center gap-4 sm:flex-row"
          style={{ animationDelay: "400ms" }}
        >
          <button
            onClick={() => go("#tuition")}
            className="btn-brass cursor-pointer rounded-md px-8 py-4 text-sm uppercase"
          >
            Begin Your Tenure
          </button>
          <button
            onClick={() => go("#treatise")}
            className="btn-ink inline-flex cursor-pointer items-center gap-2 rounded-md px-8 py-4 text-sm uppercase"
          >
            <PlayCircle className="h-4 w-4" />
            Read the Treatise
          </button>
        </div>

        {/* ---- Dashboard plate in an arch-top oak frame (the showpiece) ---- */}
        <figure
          className="rise mt-20 w-full max-w-4xl"
          style={{ animationDelay: "520ms" }}
        >
          <div className="oak-card arch-top relative overflow-hidden rounded-b-md p-5 sm:p-6">
            <div className="arch-top overflow-hidden rounded-b-sm border border-[var(--border)]">
              <DashboardPlate />
            </div>
            {/* corner brass studs */}
            {["left-3 top-3", "right-3 top-3", "left-3 bottom-3", "right-3 bottom-3"].map(
              (p) => (
                <span
                  key={p}
                  className={`absolute ${p} h-2 w-2 rounded-full bg-[var(--accent-brass)] shadow-[0_1px_2px_rgba(0,0,0,0.6)]`}
                />
              )
            )}
          </div>
          <figcaption className="mt-4 flex items-center justify-center gap-2 font-label text-[0.7rem] uppercase tracking-[0.26em] text-[var(--muted-fg)]">
            <Quote className="h-3 w-3" /> Plate I · The Agent's Reading Room
          </figcaption>
        </figure>

        <button
          onClick={() => go("#treatise")}
          aria-label="Scroll to treatise"
          className="mt-14 cursor-pointer text-[var(--muted-fg)] transition-colors hover:text-[var(--accent-brass)]"
        >
          <ArrowDown className="mx-auto h-5 w-5 animate-bounce" />
        </button>
      </div>
    </section>
  )
}

/* A self-contained, parchment-toned "dashboard" rendered in pure markup —
   no external image, so it stays scholarly and never breaks. */
function DashboardPlate() {
  const rows = [
    { task: "Qualify inbound — Brightwell RFP", state: "Sealed", tone: "brass" },
    { task: "Reply · ticket #4471 (billing)", state: "Drafted", tone: "ink" },
    { task: "Transcribe Q2 ledger, fol. 12–48", state: "Filed", tone: "brass" },
    { task: "Compose proposal — Lyceum Capital", state: "In review", tone: "crimson" },
  ]
  return (
    <div className="bg-[var(--bg-alt)] p-4 text-left sm:p-6">
      <div className="mb-5 flex items-center justify-between border-b border-[var(--border)] pb-4">
        <div>
          <p className="font-label text-[0.62rem] uppercase tracking-[0.28em] text-[var(--accent-brass)]">
            Daily Register
          </p>
          <p className="font-heading text-2xl text-[var(--fg)]">The Agent's Ledger</p>
        </div>
        <div className="hidden gap-6 sm:flex">
          {[
            { k: "Tasks", v: "1,284" },
            { k: "Hours saved", v: "312" },
            { k: "Accuracy", v: "99.4%" },
          ].map((s) => (
            <div key={s.k} className="text-right">
              <p className="font-heading text-2xl text-[var(--accent-brass)]">{s.v}</p>
              <p className="font-label text-[0.55rem] uppercase tracking-[0.2em] text-[var(--muted-fg)]">
                {s.k}
              </p>
            </div>
          ))}
        </div>
      </div>
      <ul className="space-y-2">
        {rows.map((r, i) => (
          <li
            key={r.task}
            className="flex items-center justify-between rounded-sm border border-[var(--border)] bg-[var(--muted)]/40 px-4 py-3"
          >
            <span className="flex items-center gap-3">
              <span className="font-label text-xs text-[var(--muted-fg)]">
                {["I", "II", "III", "IV"][i]}
              </span>
              <span className="font-body text-[0.95rem] text-[var(--fg)]">{r.task}</span>
            </span>
            <span
              className="rounded-full px-3 py-0.5 font-label text-[0.6rem] uppercase tracking-[0.16em]"
              style={{
                color:
                  r.tone === "brass"
                    ? "#211a14"
                    : r.tone === "crimson"
                      ? "#f5e9c8"
                      : "var(--fg)",
                background:
                  r.tone === "brass"
                    ? "var(--accent-brass)"
                    : r.tone === "crimson"
                      ? "var(--accent-crimson)"
                      : "var(--muted)",
              }}
            >
              {r.state}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
