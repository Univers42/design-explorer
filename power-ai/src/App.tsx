import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { LogoMarquee } from "@/components/LogoMarquee"
import { Stats } from "@/components/Stats"
import { Features } from "@/components/Features"
import { HowItWorks } from "@/components/HowItWorks"
import { Pricing } from "@/components/Pricing"
import { Testimonials } from "@/components/Testimonials"
import { Faq } from "@/components/Faq"
import { Signup } from "@/components/Signup"
import { Footer } from "@/components/Footer"
import { StickyCta } from "@/components/StickyCta"

export default function App() {
  // Single primary action everywhere -> the final lead-capture form.
  const goSignup = () =>
    document.querySelector("#signup")?.scrollIntoView({ behavior: "smooth" })

  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <Hero onCta={goSignup} />
        <LogoMarquee />
        <Stats />
        <Features />
        <HowItWorks onCta={goSignup} />
        <Pricing onCta={goSignup} />
        <Testimonials />
        <Faq />
        <Signup />
      </main>
      <Footer />
      <StickyCta onCta={goSignup} />
    </div>
  )
}
