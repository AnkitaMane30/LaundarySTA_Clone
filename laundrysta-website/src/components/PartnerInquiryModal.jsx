import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ArrowRight, Building2, X } from 'lucide-react'
import './PartnerInquiryModal.css'

export default function PartnerInquiryModal({ email, onClose, triggerRef }) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const mailto = `mailto:${email}?subject=${encodeURIComponent('Franchise Partnership Inquiry')}&body=${encodeURIComponent('Please include your target city, neighborhood, and background in your inquiry.')}`

  useEffect(() => {
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab') return
      const focusable = dialogRef.current?.querySelectorAll('a[href], button:not([disabled])')
      if (!focusable?.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      if (previousFocus instanceof HTMLElement) previousFocus.focus()
      else triggerRef.current?.focus()
    }
  }, [onClose, triggerRef])

  return createPortal(
    <div
      className="partner-inquiry-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        className="partner-inquiry-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="partner-inquiry-title"
        aria-describedby="partner-inquiry-description"
      >
        <button ref={closeButtonRef} className="partner-inquiry-close" type="button" aria-label="Close inquiry dialog" onClick={onClose}>
          <X size={20} aria-hidden="true" />
        </button>
        <span className="partner-inquiry-badge"><Building2 size={15} aria-hidden="true" /> PARTNERSHIP INQUIRY</span>
        <h2 id="partner-inquiry-title">Franchise Partnership Inquiries</h2>
        <p id="partner-inquiry-description" className="partner-inquiry-description">
          Thank you for your interest in joining the Laundrysta network. Our partnership team works directly with prospective franchise owners to review market opportunities.
        </p>
        <div className="partner-inquiry-contact">
          <h3>OFFICIAL PARTNER DESK</h3>
          <div className="partner-inquiry-email">
            <strong>Email:</strong>
            <a href={`mailto:${email}`}>{email}</a>
          </div>
          <p>Please include your target city, neighborhood, and background in your inquiry email.</p>
        </div>
        <div className="partner-inquiry-actions">
          <a className="btn btn--gold partner-inquiry-email-button" href={mailto}>
            OPEN EMAIL CLIENT <ArrowRight size={17} aria-hidden="true" />
          </a>
          <button className="btn partner-inquiry-dismiss" type="button" onClick={onClose}>CLOSE</button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
