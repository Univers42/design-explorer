import { Navbar } from "@/components/sections/Navbar"
import { Hero } from "@/components/sections/Hero"
import { AppsGrid } from "@/components/sections/AppsGrid"
import { ModuleDeepDive } from "@/components/sections/ModuleDeepDive"
import { Stats } from "@/components/sections/Stats"
import { Integrations } from "@/components/sections/Integrations"
import { Pricing } from "@/components/sections/Pricing"
import { Testimonials } from "@/components/sections/Testimonials"
import { Faq } from "@/components/sections/Faq"
import { FinalCta } from "@/components/sections/FinalCta"
import { Footer } from "@/components/sections/Footer"

export default function App() {
  return (
    <>
      <a
        href="#apps"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <AppsGrid />
        <ModuleDeepDive />
        <Stats />
        <Integrations />
        <Pricing />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
