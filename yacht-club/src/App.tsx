import { useCallback, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { LiquidCursor } from "@/components/LiquidCursor"
import { BackgroundVideo } from "@/components/BackgroundVideo"
import { TopBar } from "@/components/TopBar"
import { Menu } from "@/components/Menu"
import { Hero } from "@/views/Hero"
import { Fleet } from "@/views/Fleet"
import { Membership } from "@/views/Membership"
import { Experiences } from "@/views/Experiences"
import { About } from "@/views/About"
import { Contact } from "@/views/Contact"
import type { View } from "@/data"

export default function App() {
  const [view, setView] = useState<View>("home")
  const [isMenuOpen, setMenuOpen] = useState(false)
  const [subject, setSubject] = useState<string | undefined>(undefined)

  const navigate = useCallback((next: View, subj?: string) => {
    setSubject(subj)
    setView(next)
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: "auto" })
  }, [])

  // Dynamic background blur (spec: blur(100px) on fleet, blur(0) on home).
  const blur = isMenuOpen
    ? 24
    : view === "fleet"
      ? 100
      : view === "home"
        ? 0
        : 40
  const duration = view === "fleet" && !isMenuOpen ? 1.56 : 1.3

  return (
    <div className="relative min-h-dvh">
      <BackgroundVideo blur={blur} duration={duration} />
      <LiquidCursor />

      <TopBar
        onLogo={() => navigate("home")}
        onToggleMenu={() => setMenuOpen((o) => !o)}
        isMenuOpen={isMenuOpen}
      />
      <Menu open={isMenuOpen} current={view} onNavigate={(v) => navigate(v)} />

      <AnimatePresence mode="wait">
        <motion.main
          key={view}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          {view === "home" && <Hero navigate={navigate} />}
          {view === "fleet" && <Fleet navigate={navigate} />}
          {view === "membership" && <Membership navigate={navigate} />}
          {view === "experiences" && <Experiences navigate={navigate} />}
          {view === "about" && <About navigate={navigate} />}
          {view === "contact" && <Contact subject={subject} />}
        </motion.main>
      </AnimatePresence>
    </div>
  )
}
