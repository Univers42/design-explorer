import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowUpRight, Fingerprint } from "lucide-react"

/**
 * Interactive payment card — the hero's micro-interaction showpiece.
 * Tap "Send" -> loading spinner (sending) -> success check + count + haptic nudge.
 */
type State = "idle" | "sending" | "done"

export function HeroCard() {
  const [state, setState] = useState<State>("idle")
  const [amount] = useState(248.0)

  function send() {
    if (state !== "idle") return
    if ("vibrate" in navigator) navigator.vibrate?.(12)
    setState("sending")
    setTimeout(() => {
      if ("vibrate" in navigator) navigator.vibrate?.([8, 30, 8])
      setState("done")
      setTimeout(() => setState("idle"), 2600)
    }, 1100)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: -2 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-sm"
    >
      {/* floating chips */}
      <div className="floaty pointer-events-none absolute -top-6 -left-6 z-20 hidden rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-18px_rgba(0,4,31,0.4)] sm:block">
        <div className="flex items-center gap-2">
          <span className="live-dot inline-block h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
          <span className="font-inter text-sm font-medium text-[#00041f]">
            Settled instantly
          </span>
        </div>
      </div>
      <div
        className="floaty pointer-events-none absolute -right-5 -bottom-7 z-20 hidden rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-18px_rgba(0,4,31,0.4)] sm:block"
        style={{ animationDelay: "1.2s" }}
      >
        <span className="font-inter text-sm font-medium text-[#5c3779]">
          0.0% on transfers
        </span>
      </div>

      <div className="relative overflow-hidden rounded-[28px] border border-white/60 bg-white/85 p-6 shadow-[0_30px_80px_-30px_rgba(0,4,31,0.55)] backdrop-blur-xl">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="font-inter text-xs tracking-wide text-[#6b6f7d] uppercase">
              Send to
            </p>
            <p className="font-manrope text-lg font-semibold text-[#00041f]">
              Mara Lindqvist
            </p>
          </div>
          <div className="grad-ring grid h-11 w-11 place-items-center rounded-full brand-grad-bg text-white">
            ML
          </div>
        </div>

        <div className="mb-6 rounded-2xl bg-[#f4f6fb] p-5 text-center">
          <p className="font-inter text-xs text-[#6b6f7d]">Amount</p>
          <p className="font-manrope text-4xl font-bold text-[#00041f]">
            ${amount.toFixed(2)}
          </p>
          <p className="mt-1 font-inter text-xs text-[#22c55e]">
            Fee $0.00 · arrives in &lt;1s
          </p>
        </div>

        <button
          onClick={send}
          disabled={state !== "idle"}
          className="pop ripple-host relative flex h-14 w-full items-center justify-center gap-2 overflow-hidden rounded-2xl font-inter text-base font-semibold text-white transition-colors"
          style={{
            background:
              state === "done"
                ? "#22c55e"
                : "linear-gradient(90deg,#b56939,#5c3779,#454bbb)",
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {state === "idle" && (
              <motion.span
                key="idle"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.14 }}
                className="flex items-center gap-2"
              >
                <Fingerprint className="h-5 w-5" /> Hold to send
              </motion.span>
            )}
            {state === "sending" && (
              <motion.span
                key="sending"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14 }}
                className="flex items-center gap-2"
              >
                <span className="spinner" /> Sending…
              </motion.span>
            )}
            {state === "done" && (
              <motion.span
                key="done"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.34, 1.56, 0.64, 1] }}
                className="flex items-center gap-2"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5">
                  <path
                    className="check-draw"
                    d="M5 12.5l4 4 10-10"
                    fill="none"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Sent · ${amount.toFixed(0)}
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        <div className="mt-4 flex items-center justify-center gap-1 font-inter text-xs text-[#6b6f7d]">
          Tap the button to feel it
          <ArrowUpRight className="h-3.5 w-3.5" />
        </div>
      </div>
    </motion.div>
  )
}
