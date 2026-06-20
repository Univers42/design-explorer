import { useState } from "react"
import { Nav } from "@/components/Nav"
import { Hero } from "@/views/Hero"
import { LogoStrip } from "@/components/LogoStrip"
import { Showcase } from "@/views/Showcase"
import { Capabilities } from "@/views/Capabilities"
import { StartSection } from "@/views/StartSection"
import { Process } from "@/views/Process"
import { Pricing } from "@/views/Pricing"
import { Faq } from "@/views/Faq"
import { Contact } from "@/views/Contact"
import { Footer } from "@/views/Footer"
import { ContactForm } from "@/components/ContactForm"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export default function App() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const openContact = () => setDialogOpen(true)

  return (
    <div className="relative min-h-screen bg-[#05070d] text-white">
      <Nav onContact={openContact} />

      <main>
        <Hero onContact={openContact} />
        <LogoStrip />
        <Showcase onContact={openContact} />
        <Capabilities />
        <StartSection onContact={openContact} />
        <Process />
        <Pricing onContact={openContact} />
        <Faq />
        <Contact />
      </main>

      <Footer onContact={openContact} />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="border-white/15 bg-[#0b0f1a]/95 backdrop-blur-2xl sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="font-heading text-3xl font-normal text-white">
              Start your project
            </DialogTitle>
            <DialogDescription className="text-white/60">
              Share a few details and we'll be in touch within a business day.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-2">
            <ContactForm compact />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
