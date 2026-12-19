import { useState } from 'react'
import { IMAGES } from '../data/images'

// Uses the supplied logo asset. Wordmark text only appears while /public/images/logo.png is missing.
export default function Logo({ className = '' }) {
  const [failed, setFailed] = useState(false)
  return failed ? (
    <span className={`logo-fallback ${className}`}>Laundrysta</span>
  ) : (
    <img className={`logo-img ${className}`} src={IMAGES.logo.src} alt={IMAGES.logo.alt} onError={() => setFailed(true)} />
  )
}
