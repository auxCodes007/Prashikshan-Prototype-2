import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import RoleCards from '../components/RoleCards'
import ProblemStatement from '../components/ProblemStatement'
import Features from '../components/Features'
import HowItWorks from '../components/HowItWorks'
import IndustryBenefits from '../components/IndustryBenefits'
import Footer from '../components/Footer'

const HomePage = () => {
  return (
    <div className="HomePage">
      <Navbar />
      <main>
        <Hero />
        <RoleCards />
        <ProblemStatement />
        <Features />
        <HowItWorks />
        <IndustryBenefits />
      </main>
      <Footer />
    </div>
  )
}

export default HomePage