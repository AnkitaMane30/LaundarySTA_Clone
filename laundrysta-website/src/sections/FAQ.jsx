import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import AnimatedWords from '../components/AnimatedWords'
import { handleAnchor } from '../utils'
import './FAQ.css'

const CONTACT_NOTE = 'Please submit the franchise enquiry form so the Laundrysta team can discuss this with you.'
const FAQS = [
  { q: 'What is the Laundrysta franchise ecosystem?', a: 'It is an integrated garment-care business ecosystem that connects customer collection, professional processing and technology-enabled delivery under the Laundrysta brand.' },
  { q: 'How do the three components work together?', a: 'The Boutique Collection Studio is where customers submit garments. The Centralized Cloud Atelier cleans, inspects and finishes them. Laundrysta OS & Valet Network manages orders and coordinates delivery. They are three connected parts of one ecosystem, not separate franchise packages.' },
  { q: 'What is the investment required?', a: `Investment details are discussed directly with the Laundrysta team. ${CONTACT_NOTE}`, cta: true },
  { q: 'What location or space is required?', a: `Location and space requirements are discussed during the partnership conversation. ${CONTACT_NOTE}`, cta: true },
  { q: 'What support does Laundrysta provide?', a: `Details of partner support are confirmed by the Laundrysta team. ${CONTACT_NOTE}`, cta: true },
  { q: 'How can I become a franchise partner?', a: 'Submit the enquiry form on this page with your details and preferred location. The Laundrysta team can then connect with you to discuss the opportunity.', cta: true },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)
  return (
    <section id="faq" className="section">
      <div className="container faq">
        <div className="section-head section-head--center">
          <h2><AnimatedWords>Frequently Asked Questions</AnimatedWords></h2>
        </div>
        <div className="faq__list">
          {FAQS.map((f, i) => {
            const open = openIndex === i
            return (
              <div key={f.q} className={`faq__item ${open ? 'is-open' : ''}`}>
                <h3>
                  <button id={`faq-q-${i}`} aria-expanded={open} aria-controls={`faq-a-${i}`} onClick={() => setOpenIndex(open ? -1 : i)}>
                    <span>{f.q}</span>
                    <span className="faq__icon">{open ? <Minus size={18} /> : <Plus size={18} />}</span>
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="faq__panel">
                  <div className="faq__panel-inner">
                    <p>{f.a}</p>
                    {f.cta && <a href="#franchise-enquiry" className="faq__link" onClick={(e) => handleAnchor(e, 'franchise-enquiry')}>Go to the enquiry form</a>}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
