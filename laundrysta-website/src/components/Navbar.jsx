import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import { handleAnchor } from '../utils'
import './Navbar.css'

const LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'opportunity' },
  { label: 'Partner Journey', id: 'journey' },
  { label: 'Services', id: 'services' },
  { label: 'How It Works', id: 'how-it-works' },
  { label: 'Download App', id: 'download-app' },
  { label: 'FAQ', id: 'faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`navbar ${scrolled || open ? 'navbar--solid' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__logo" aria-label="Laundrysta home" onClick={(e) => handleAnchor(e, 'home', close)}>
          <Logo />
        </a>
        <nav id="primary-nav" className={`navbar__links ${open ? 'is-open' : ''}`} aria-label="Primary">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => handleAnchor(e, l.id, close)}>{l.label}</a>
          ))}
          <a href="#journey" className="btn btn--ghost navbar__cta" onClick={(e) => handleAnchor(e, 'journey', close)}>
            Become a Partner
          </a>
        </nav>
        <button className="navbar__toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen((o) => !o)}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
    </header>
  )
}
