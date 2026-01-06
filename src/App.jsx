import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Process from './components/Process'
import Portfolio from './components/Portfolio'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SmokeyCursor from "./components/SmokeyCursor"

function App() {
  return (
    <>
      {/* 1. The Fluid Effect Layer */}
      <SmokeyCursor /> 

      <div className="App">
        
        <Header />
        <Hero />
        <Services />
        <Process />
        <Portfolio />
        <About />
        <Contact />
        <Footer />
      </div>
    </>
  )
}

export default App