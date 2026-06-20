import Nav from "./components/Nav"
import Hero from "./components/Hero"
import About from "./components/About"
import Courses from "./components/Courses"
import Instructors from "./components/Instructors"
import Testimonials from "./components/Testimonials"
import Journal from "./components/Journal"
import Pricing from "./components/Pricing"
import Faq from "./components/Faq"
import Apply from "./components/Apply"
import Footer from "./components/Footer"

export default function App() {
  return (
    <div className="relative min-h-screen bg-paper text-ink">
      <Nav />
      <main>
        <Hero />
        <About />
        <Courses />
        <Instructors />
        <Testimonials />
        <Journal />
        <Pricing />
        <Faq />
        <Apply />
      </main>
      <Footer />
    </div>
  )
}
