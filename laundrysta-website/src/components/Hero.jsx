import { useEffect, useState } from 'react'
import Img from './Img'
import { IMAGES } from '../data/images'
import { handleAnchor } from '../utils'
import './Hero.css'

const HERO_SLIDE_INTERVAL = 4000
const TYPEWRITER_INTERVAL = 45
const HEADING_PARTS = [
  { text: 'Build Your Own ' },
  { text: 'Laundry Business', className: 'gold' },
  { text: ' with Laundrysta.' },
]
const HEADING_CHARACTER_COUNT = HEADING_PARTS.reduce((count, part) => count + part.text.length, 0)

function CharacterText({ text, startAt, className, visibleCount }) {
  const visibleLength = Math.min(text.length, Math.max(0, visibleCount - startAt))
  return <span className={className} aria-hidden="true">{text.slice(0, visibleLength)}</span>
}

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [typedCount, setTypedCount] = useState(1)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % IMAGES.heroSlides.length)
    }, HERO_SLIDE_INTERVAL)

    return () => window.clearInterval(intervalId)
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTypedCount(HEADING_CHARACTER_COUNT)
      return undefined
    }

    let currentCount = 1
    const intervalId = window.setInterval(() => {
      currentCount += 1
      setTypedCount(currentCount)
      if (currentCount >= HEADING_CHARACTER_COUNT) window.clearInterval(intervalId)
    }, TYPEWRITER_INTERVAL)

    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <section id="home" className="hero">
      {IMAGES.heroSlides.map((image, index) => (
        <Img
          key={image.src}
          image={image}
          className={`hero__bg${index === activeSlide ? ' hero__bg--active' : ''}`}
          eager={index === 0}
          decorative
        />
      ))}
      <div className="hero__overlay" aria-hidden="true" />
      <div className="container hero__content">
        <span className="eyebrow">Franchise Opportunities</span>
      <h1 className={`hero__heading${typedCount < HEADING_CHARACTER_COUNT ? ' is-typing' : ''}`} aria-label="Build Your Own Laundry Business with Laundrysta.">
        <CharacterText {...HEADING_PARTS[0]} startAt={0} visibleCount={typedCount} />
        <CharacterText {...HEADING_PARTS[1]} startAt={HEADING_PARTS[0].text.length} visibleCount={typedCount} />
        <CharacterText
          {...HEADING_PARTS[2]}
          startAt={HEADING_PARTS[0].text.length + HEADING_PARTS[1].text.length}
          visibleCount={typedCount}
        />
        </h1>
        <p>
          Step into the garment-care industry with Laundrysta. Explore franchise opportunities supported by professional
          processing, smart technology and an integrated service network.
        </p>
        <div className="hero__actions">
          <a href="#franchise-options" className="btn btn--gold" onClick={(e) => handleAnchor(e, 'franchise-options')}>
            Explore Franchise Opportunities
          </a>
          <a href="#download-app" className="btn btn--ghost" onClick={(e) => handleAnchor(e, 'download-app')}>
            Download App
          </a>
        </div>
      </div>
    </section>
  )
}
