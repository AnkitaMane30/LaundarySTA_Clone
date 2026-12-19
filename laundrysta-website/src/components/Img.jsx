import { useState } from 'react'
import { ImageOff } from 'lucide-react'

// Image with lazy loading and a clearly-labelled placeholder when the asset is missing.
export default function Img({ image, className = '', eager = false, decorative = false }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div
        className={`img-placeholder ${className}`}
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : image.alt}
        aria-hidden={decorative ? 'true' : undefined}
      >
        <ImageOff size={28} aria-hidden="true" />
        <span>Placeholder: add {image.src}</span>
      </div>
    )
  }
  return (
    <img
      className={className}
      src={image.src}
      alt={decorative ? '' : image.alt}
      aria-hidden={decorative ? 'true' : undefined}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}
