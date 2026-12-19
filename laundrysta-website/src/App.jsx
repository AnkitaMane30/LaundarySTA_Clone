import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import BusinessOpportunity from './sections/BusinessOpportunity'
import FranchiseEcosystem from './sections/FranchiseEcosystem'
import Services from './sections/Services'
import About from './sections/About'
import HowItWorks from './sections/HowItWorks'
import WhyLaundrysta from './sections/WhyLaundrysta'
import DownloadApp from './sections/DownloadApp'
import PartnershipJourney from './sections/PartnershipJourney'
import FAQ from './sections/FAQ'
import EnquiryForm from './sections/EnquiryForm'
import PartnerLogin from './sections/PartnerLogin'

export default function App() {
  const isPartnerLoginPage = window.location.pathname === '/partner-login'

  useEffect(() => {
    if (isPartnerLoginPage) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        if (entry.target.matches('h1')) {
          entry.target.classList.add('is-character-revealed')
        } else if (entry.target.matches('h2')) {
          entry.target.classList.add('scroll-section-heading')
        } else {
          entry.target.classList.add('scroll-content-revealed')
        }
        currentObserver.unobserve(entry.target)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' })

    document.querySelectorAll('main h2')
      .forEach((element) => observer.observe(element))

    document.querySelectorAll('main section:not(#home), footer').forEach((element) => {
      element.classList.add('scroll-content-reveal')
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [isPartnerLoginPage])

  if (isPartnerLoginPage) return <PartnerLogin />

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <BusinessOpportunity />
        <FranchiseEcosystem />
        <PartnershipJourney />
        <WhyLaundrysta />
        <Services />
        <HowItWorks />
        <DownloadApp />
        <About />
        <FAQ />
        <EnquiryForm />
      </main>
      <Footer />
    </div>
  )
}
