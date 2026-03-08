import { useState } from 'react'
import './index.css'
import TopHeader from './public/layout/TopHeader.jsx'
import Navbar from './public/layout/Navbar.jsx'
import HeroSection from './public/layout/HeroSection.jsx'
import TechPartners from './public/layout/TechPartners.jsx'

function App() {

  return (
    <div className="font-sans antialiased text-slate-900">
      <TopHeader />
      <Navbar />
      <HeroSection />
      <TechPartners />
    </div>
  )
}

export default App
