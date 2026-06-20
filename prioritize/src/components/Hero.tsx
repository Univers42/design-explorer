import { motion } from "motion/react"
import { Folder, Check, Calendar, Flag, ArrowUpRight } from "lucide-react"
import { BrandMark } from "./Brand"

export function Hero() {
  return (
    <section id="top" className="bg-[#FDFDFD] px-3 sm:px-6 pt-6 pb-10">
      {/* The massive flat card */}
      <div className="relative mx-auto w-full max-w-[1320px] min-h-[85vh] py-28 md:py-32 bg-white rounded-2xl md:rounded-[2.5rem] border border-black/10 overflow-hidden flex flex-col items-center justify-center text-center">
        {/* Dot-grid noise */}
        <div className="absolute inset-0 pointer-events-none flat-dots" aria-hidden="true" />

        {/* ===== Floating decorative blocks ===== */}

        {/* Top-left: yellow sticky note + folder/check */}
        <div className="absolute top-10 -left-10 sm:top-14 sm:left-2 md:left-8 lg:left-16 scale-[0.4] sm:scale-50 md:scale-75 lg:scale-90 origin-top-left pointer-events-none select-none">
          <motion.div
            initial={{ opacity: 0, rotate: 2, y: 12 }}
            animate={{ opacity: 1, rotate: 3, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="relative bg-[#FFF188] p-7 w-56 rounded-sm shadow-md"
          >
            <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#D32F2F]" />
            <p className="font-handwriting text-[21px] leading-snug text-[#424242]">
              Capture fleeting thoughts, organize project details, and execute
              with precision.
            </p>
          </motion.div>
        </div>

        {/* Bottom-left: folder with checked card */}
        <div className="absolute bottom-12 -left-8 sm:bottom-16 sm:left-2 md:left-10 lg:left-20 scale-[0.4] sm:scale-50 md:scale-75 lg:scale-90 origin-bottom-left pointer-events-none select-none">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease: "easeOut" }}
            className="relative"
          >
            <Folder className="w-72 h-72 text-white" fill="rgba(255,255,255,0.6)" strokeWidth={1} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="-rotate-2 bg-white rounded-xl border border-black/10 px-5 py-4 flex items-center gap-3 shadow-sm">
                <span className="grid place-items-center w-8 h-8 rounded-lg bg-[#2563EB]">
                  <Check className="w-5 h-5 text-white" strokeWidth={3} />
                </span>
                <span className="text-base font-medium text-[#141414]">
                  Ship v2.0
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Top-right: priority list card */}
        <div className="absolute top-12 -right-10 sm:top-16 sm:right-2 md:right-10 lg:right-20 scale-[0.4] sm:scale-50 md:scale-75 lg:scale-90 origin-top-right pointer-events-none select-none">
          <motion.div
            initial={{ opacity: 0, rotate: -3, y: 14 }}
            animate={{ opacity: 1, rotate: -2, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }}
            className="w-64 bg-white rounded-2xl border border-black/10 p-5 shadow-md text-left"
          >
            <div className="flex items-center gap-2 mb-4">
              <Flag className="w-5 h-5 text-[#F97316]" />
              <span className="text-sm font-semibold text-[#141414]">Today</span>
            </div>
            {[
              { c: "#2563eb", t: "Draft launch post", done: true },
              { c: "#16a34a", t: "Review pull request", done: true },
              { c: "#f97316", t: "Plan Q3 roadmap", done: false },
            ].map((r) => (
              <div key={r.t} className="flex items-center gap-3 py-2">
                <span
                  className="grid place-items-center w-5 h-5 rounded-md shrink-0"
                  style={{ background: r.done ? r.c : "transparent", border: r.done ? "none" : `2px solid ${r.c}` }}
                >
                  {r.done && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
                </span>
                <span className={`text-[15px] ${r.done ? "line-through text-gray-400" : "text-[#141414]"}`}>
                  {r.t}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom-right: calendar chip */}
        <div className="absolute bottom-14 -right-8 sm:bottom-20 sm:right-3 md:right-12 lg:right-24 scale-[0.4] sm:scale-50 md:scale-75 lg:scale-90 origin-bottom-right pointer-events-none select-none">
          <motion.div
            initial={{ opacity: 0, rotate: 3, y: 16 }}
            animate={{ opacity: 1, rotate: 4, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
            className="bg-[#2563EB] rounded-2xl p-5 w-52 text-left shadow-lg shadow-blue-500/20"
          >
            <Calendar className="w-6 h-6 text-white/90 mb-3" />
            <p className="text-white text-lg font-semibold leading-tight">
              This week
            </p>
            <p className="text-blue-100 text-sm">12 tasks shipped</p>
          </motion.div>
        </div>

        {/* ===== Central content ===== */}
        <div className="relative z-10 px-6 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mx-auto mb-8 grid place-items-center w-16 h-16 bg-white rounded-2xl border border-black/[0.06] drop-shadow-[0_4px_12px_rgba(0,0,0,0.1)]"
          >
            <BrandMark className="w-8 h-8" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-[#141414]"
          >
            Draft, build, and ship
            <br />
            <span className="text-gray-500">every single idea</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="mt-6 text-lg sm:text-xl text-gray-400"
          >
            Organize your workflow and realize your creative vision.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.6, ease: "easeOut" }}
            className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <motion.a
              href="#cta"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.16 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#2563EB] text-white text-base font-medium rounded-xl shadow-lg shadow-blue-500/20 hover:bg-blue-700 flat-trans cursor-pointer"
            >
              Start free trial
              <ArrowUpRight className="w-5 h-5" />
            </motion.a>
            <a
              href="#workflow"
              className="inline-flex items-center px-7 py-3.5 text-base font-medium text-[#141414] bg-white border border-black/10 rounded-xl hover:bg-gray-50 flat-trans cursor-pointer"
            >
              See how it works
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-6 text-sm text-gray-400"
          >
            Free forever plan. No credit card required.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
