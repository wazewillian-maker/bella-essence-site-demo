import About from '../components/About.jsx'
import BookingCTA from '../components/BookingCTA.jsx'
import Contact from '../components/Contact.jsx'
import Differentials from '../components/Differentials.jsx'
import FeaturedTreatment from '../components/FeaturedTreatment.jsx'
import Gallery from '../components/Gallery.jsx'
import Hero from '../components/Hero.jsx'
import Services from '../components/Services.jsx'
import Testimonials from '../components/Testimonials.jsx'
import { useScrollReveal } from '../hooks/useScrollReveal.js'

function Home() {
  useScrollReveal()

  return (
    <>
      <Hero />
      <Differentials />
      <Services />
      <FeaturedTreatment />
      <Gallery />
      <About />
      <Testimonials />
      <BookingCTA />
      <Contact />
    </>
  )
}

export default Home
