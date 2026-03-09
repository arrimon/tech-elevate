import { useState } from 'react'
import './index.css'
import TopHeader from './public/layout/TopHeader.jsx'
import Navbar from './public/layout/Navbar.jsx'
import HeroSection from './public/layout/HeroSection.jsx'
import TechPartners from './public/layout/TechPartners.jsx'
import CarouselSection from './public/layout/CarouselSection.jsx'
import Footer from './public/layout/Footer.jsx'
import HallOfFame from './public/layout/HallOfFame.jsx'
import ElevateBanner from './public/layout/ElevateBanner.jsx'
import CoursesSection from './public/layout/CoursesSection.jsx'

function App() {

  return (
    <div className="font-sans antialiased text-slate-900">
      <TopHeader />
      <Navbar />
      <HeroSection />
      <TechPartners />
      <CarouselSection />
      <ElevateBanner />
      <CoursesSection />
      <HallOfFame />
      <Footer />
    </div>
  )
}

export default App
