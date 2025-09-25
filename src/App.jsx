import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Benefits from './components/Benefits/Benefits'
import Hero from './components/Hero/Hero'
import SectionHeader from './components/SectionHeader/SectionHeader'

import Navigate from './components/Navigate/Navigate'
import Footer from './components/Footer/Footer'
import FAQ from './components/FAQ/FAQ'
import TestimonialCardSlider from './components/Testimonial/TestimonialCarsSlider.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <main className='main'>
     <Navbar />
     <Hero />
     <Benefits />
      <TestimonialCardSlider />
      <FAQ />
     <Navigate />
     <Footer />

    </main>
  )
}

export default App
