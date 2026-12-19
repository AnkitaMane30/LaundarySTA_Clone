import { useEffect, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import AnimatedWords from '../components/AnimatedWords'
import Img from '../components/Img'
import { IMAGES } from '../data/images'
import { handleAnchor } from '../utils'
import './BusinessOpportunity.css'

const OPPORTUNITY_SLIDE_INTERVAL = 4000

export default function BusinessOpportunity() {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % IMAGES.opportunitySlides.length)
    }, OPPORTUNITY_SLIDE_INTERVAL)

    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <section id="opportunity" className="section opportunity">
      <div className="container opportunity__grid">
        <div className="opportunity__text">
          <h2>
            <AnimatedWords>
              <span className="opportunity__heading-line">Step Into the</span>
              <span className="opportunity__heading-line gold">Growing</span>
              <span className="opportunity__heading-line gold">Garment-Care</span>
              <span className="opportunity__heading-line">Business</span>
            </AnimatedWords>
          </h2>
          <p>
            Laundrysta is a garment-care business ecosystem that brings together customer interaction, professional
            garment processing and technology-enabled operations under one brand.
          </p>
          <p>
            Instead of running every part of the process alone, a franchise partner becomes part of a connected network:
            customers hand over garments at a collection point, a central facility cleans and finishes them, and
            technology coordinates orders and delivery.
          </p>
          <a href="#franchise-options" className="btn btn--navy" onClick={(e) => handleAnchor(e, 'franchise-options')}>
            See How the Ecosystem Fits Together <ArrowDown size={18} />
          </a>
        </div>
        <div className="opportunity__media">
          {IMAGES.opportunitySlides.map((image, index) => (
            <Img
              key={image.src}
              image={image}
              className={`opportunity__image${index === activeSlide ? ' opportunity__image--active' : ''}`}
              eager={index === 0}
              decorative={index !== activeSlide}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
