import { useCallback, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Sparkles } from "lucide-react"
import { Header } from "./components/Header"
import { Hero } from "./components/Hero"
import { TrustStrip } from "./components/TrustStrip"
import { Features } from "./components/Features"
import { Insights } from "./components/Insights"
import { TextFill } from "./components/TextFill"
import { Pricing } from "./components/Pricing"
import { Faq } from "./components/Faq"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  const [toast, setToast] = useState(false)

  // Any "get app / sign up" action scrolls to the form and fires a quick toast.
  const onCta = useCallback(() => {
    if ("vibrate" in navigator) navigator.vibrate?.(8)
    document
      .getElementById("get-app")
      ?.scrollIntoView({ behavior: "smooth", block: "center" })
    setToast(true)
    window.setTimeout(() => setToast(false), 2200)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <Header onCta={onCta} />
      <main>
        <Hero onCta={onCta} />
        <TrustStrip />
        <Features />
        <Insights />
        <TextFill />
        <Pricing onCta={onCta} />
        <Faq />
        <Contact />
      </main>
      <Footer onCta={onCta} />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.34, 1.56, 0.64, 1] }}
            className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#00041f] px-5 py-3 text-white shadow-[0_20px_50px_-15px_rgba(0,4,31,0.6)]"
          >
            <Sparkles className="h-4 w-4 text-[#f59e0b]" />
            <span className="font-inter text-sm font-medium">
              Almost there — pop your email below
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
