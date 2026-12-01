import { motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Solutions from './components/Solutions'
import Services from './components/Services'
import Partners from './components/Partners'
import Process from './components/Process'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  // Scroll progress bar at the top of the page
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  return (
    <>
      <motion.div
        style={{ scaleX, transformOrigin: '0%' }}
        className="fixed inset-x-0 top-0 z-[60] h-0.5 bg-gradient-to-r from-grape-400 to-lime-brand"
      />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Solutions />
        <Services />
        <Partners />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
