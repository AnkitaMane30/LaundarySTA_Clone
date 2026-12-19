import { useEffect, useRef, useState } from 'react'
import { Network, Cpu, Factory, Handshake } from 'lucide-react'
import AnimatedWords from '../components/AnimatedWords'
import './WhyLaundrysta.css'

const FEATURES = [
  { Icon: Network, title: 'Integrated Business Ecosystem', text: 'Connected collection, processing and delivery operations.' },
  { Icon: Cpu, title: 'Technology-Driven Operations', text: 'Technology-enabled approach to garment-care operations.' },
  { Icon: Factory, title: 'Professional Processing Infrastructure', text: 'Centralized garment-care processing as part of the ecosystem.' },
  { Icon: Handshake, title: 'Franchise Partnership', text: 'Opportunity to build a business within the Laundrysta network.' },
]

export default function WhyLaundrysta() {
  const [isVisible, setIsVisible] = useState(false)
  const featuresRef = useRef(null)

  useEffect(() => {
    const features = featuresRef.current
    if (!features) return undefined

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setIsVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setIsVisible(true)
      observer.disconnect()
    }, { threshold: 0.15, rootMargin: '0px 0px -24px 0px' })

    observer.observe(features)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="why-laundrysta" className="section">
      <div className="container why">
        <div className="why__panel">
          <h2><AnimatedWords>Why Partner with <span className="gold">Laundrysta?</span></AnimatedWords></h2>
          <p>Be part of an integrated garment-care ecosystem that brings together professional processing, smart technology and a connected service network.</p>
        </div>
        <ul ref={featuresRef} className={`why__grid${isVisible ? ' why__grid--visible' : ''}`}>
          {FEATURES.map(({ Icon, title, text }) => (
            <li key={title} className="why__item">
              <Icon size={26} className="why__icon" aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
