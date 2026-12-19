import { MapPin, Phone, Mail, ArrowUp } from 'lucide-react'
import Logo from './Logo'
import { CONFIG } from '../config'
import { handleAnchor, scrollToId } from '../utils'
import './Footer.css'

const { CONTACT } = CONFIG

// Links without a confirmed destination (see src/config.js) are hidden rather than shown as dead links.
const NAV = [
  { label: 'Garment Services', id: 'services' },
  { label: 'How It Works', id: 'how-it-works' },
  { label: 'Why Laundrysta', id: 'why-laundrysta' },
  { label: 'Download App', id: 'download-app' },
  { label: 'Frequently Asked Questions', id: 'faq' },
  { label: 'Privacy Policy', href: CONFIG.PRIVACY_POLICY_URL },
].filter((l) => l.id || l.href)

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo />
          <p>Laundrysta is a garment-care company combining professional processing, smart technology and a connected service network.</p>
          <span className="footer__tagline">PREMIUM CARE FOR EVERY FABRIC</span>
        </div>

        <nav className="footer__col" aria-label="Footer">
          <h4>Navigation</h4>
          <ul>
            {NAV.map((l) => (
              <li key={l.label}>
                {l.id ? <a href={`#${l.id}`} onClick={(e) => handleAnchor(e, l.id)}>{l.label}</a> : <a href={l.href}>{l.label}</a>}
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h4>Contact &amp; Address</h4>
          <ul className="footer__contact">
            <li><MapPin size={20} /><address>{CONTACT.addressLines.map((l) => <span key={l}>{l}<br /></span>)}</address></li>
            <li><Phone size={20} /><a href={`tel:+91${CONTACT.mobile}`}>{CONTACT.mobile}</a></li>
            <li><Mail size={20} /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
          </ul>
        </div>

        <div className="footer__portal">
          <span className="footer__portal-label">FRANCHISE PORTAL</span>
          <h4>Already a Laundrysta franchise partner?</h4>
          <p>Sign in to access your franchise studio management tools, daily factory dispatch manifests, inventory tracking, and operations console.</p>
          <a className="btn btn--gold" href="/partner-login">LOGIN TO FRANCHISE PORTAL</a>
          <p className="footer__support">Partner Support: <a href={`mailto:${CONTACT.partnerSupport}`}>{CONTACT.partnerSupport}</a></p>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© 2026 Laundrysta. All rights reserved.</span>
        <div className="footer__bottom-links">
          {CONFIG.PRIVACY_POLICY_URL && <a href={CONFIG.PRIVACY_POLICY_URL}>Privacy Policy</a>}
          <a href="/partner-login">Franchise Sign In</a>
          <button className="footer__top" aria-label="Back to top" onClick={() => scrollToId('home')}><ArrowUp size={20} /></button>
        </div>
      </div>
    </footer>
  )
}
