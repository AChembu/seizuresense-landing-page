import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import BrainwaveBands from './components/BrainwaveBands'
import Stats from './components/Stats'
import TechStack from './components/TechStack'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="grain bg-grid">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <BrainwaveBands />
      <Stats />
      <TechStack />
      <CTA />
      <Footer />
    </div>
  )
}

export default App
