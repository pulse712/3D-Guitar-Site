import StarfieldBackground from './components/StarfieldBackground'
import TopScroller from './components/layout/TopScroller'
import Header from './components/layout/Header'
import Hero from './components/sections/Hero'
import UniverseSection from './components/sections/UniverseSection'
import ShippingBand from './components/sections/ShippingBand'
import FingerProtector from './components/sections/FingerProtector'
import Testimonials from './components/sections/Testimonials'
import CMSConcept from './components/sections/CMSConcept'
import Footer from './components/layout/Footer'

export default function App() {
  return (
    <>
      <StarfieldBackground />
      <div className="site-shell">
        <TopScroller />
        <Header />
        <main>
          <Hero />
          <UniverseSection />
          <ShippingBand />
          <FingerProtector />
          <Testimonials />
          <CMSConcept />
        </main>
        <Footer />
      </div>
    </>
  )
}
