import { useEffect, useRef, useState } from 'react'
import './Timeline.css'

// Shared timeline: horizontal on desktop, vertical on mobile. Used by How It Works and Partnership Journey.
export default function Timeline({ steps, stepLabels = false, className = '', revealOnScroll = false }) {
  const [isVisible, setIsVisible] = useState(false)
  const timelineRef = useRef(null)

  useEffect(() => {
    if (!revealOnScroll) return undefined

    const timeline = timelineRef.current
    if (!timeline) return undefined

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setIsVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setIsVisible(true)
      observer.disconnect()
    }, { threshold: 0.15, rootMargin: '0px 0px -24px 0px' })

    observer.observe(timeline)
    return () => observer.disconnect()
  }, [revealOnScroll])

  const timelineClasses = [
    'timeline',
    className,
    revealOnScroll && 'timeline--sequential',
    revealOnScroll && isVisible && 'is-visible',
  ].filter(Boolean).join(' ')

  return (
    <ol ref={timelineRef} className={timelineClasses}>
      {steps.map(({ Icon, title, text }, i) => (
        <li key={title} className="timeline__step">
          <span className="timeline__marker">{i + 1}</span>
          <span className="timeline__icon"><Icon size={22} aria-hidden="true" /></span>
          {stepLabels && <span className="timeline__label">STEP {String(i + 1).padStart(2, '0')}</span>}
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  )
}
