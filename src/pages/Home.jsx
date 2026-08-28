import { useState } from 'react'
import About from '../components/About.jsx'
import Atmosphere from '../components/Atmosphere.jsx'
import BackToTop from '../components/BackToTop.jsx'
import Cabins from '../components/Cabins.jsx'
import Contact from '../components/Contact.jsx'
import Delivery from '../components/Delivery.jsx'
import Footer from '../components/Footer.jsx'
import Gallery from '../components/Gallery.jsx'
import Hero from '../components/Hero.jsx'
import InstagramSection from '../components/InstagramSection.jsx'
import Location from '../components/Location.jsx'
import Menu from '../components/Menu.jsx'
import MobileActionBar from '../components/MobileActionBar.jsx'
import Navbar from '../components/Navbar.jsx'
import ReservationModal from '../components/ReservationModal.jsx'
import SignatureDish from '../components/SignatureDish.jsx'
import { useSectionScroll } from '../hooks/useScroll.js'

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false)
  const scrollTo = useSectionScroll()

  const openBooking = () => setBookingOpen(true)
  const closeBooking = () => setBookingOpen(false)
  const goToMenu = () => scrollTo('menu')

  return (
    <div className="relative">
      <Navbar onBook={openBooking} />

      <main>
        <Hero onBook={openBooking} onMenu={goToMenu} />
        <About onBook={openBooking} />
        <Menu />
        <SignatureDish onBook={openBooking} />
        <Gallery />
        <Atmosphere />
        <Cabins onBook={openBooking} />
        <Delivery />
        <Location />
        <Contact />
        <InstagramSection />
      </main>

      <Footer />

      <MobileActionBar onBook={openBooking} />
      <BackToTop />
      <ReservationModal open={bookingOpen} onClose={closeBooking} />
    </div>
  )
}