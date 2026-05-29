import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Benefits from './components/Benefits'
import Partners from './components/Partners'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import Process from './components/Process'
import Comparison from './components/Comparison'
import Testimonials from './components/Testimonials'
// import Pricing from './components/Pricing'
import About from './components/About'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div style={{ fontFamily: 'var(--font-body)' }}>
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <Partners />
        <Services />
        <Portfolio />
        <Process />
        <Comparison />
        <Testimonials />
        {/* <Pricing /> */}
        <About />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
