import { useRef, useState } from 'react'
import { FileText, MessagesSquare, MapPin, Rocket, ArrowRight } from 'lucide-react'
import AnimatedWords from '../components/AnimatedWords'
import Timeline from '../components/Timeline'
import { CONFIG } from '../config'
import PartnerInquiryModal from '../components/PartnerInquiryModal'

const STEPS = [
  { Icon: FileText, title: 'Submit an Enquiry', text: 'Share your contact details and interest.' },
  { Icon: MessagesSquare, title: 'Discuss Opportunities', text: 'Connect with the team to understand the ecosystem and requirements.' },
  { Icon: MapPin, title: 'Plan Your Business', text: 'Discuss location, infrastructure and partnership arrangements.' },
  { Icon: Rocket, title: 'Start Your Journey', text: 'Complete necessary formalities and prepare for launch.' },
]

export default function PartnershipJourney() {
  const { CONTACT } = CONFIG
  const [isInquiryOpen, setIsInquiryOpen] = useState(false)
  const applyButtonRef = useRef(null)

  return (
    <section id="journey" className="section section--off partnership-journey">
      <div className="container">
        <div className="section-head section-head--center">
          <h2><AnimatedWords>Your Journey to Becoming a <span className="gold">Franchise Partner</span></AnimatedWords></h2>
          <p>Start your journey with Laundrysta through a simple and guided partnership process.</p>
        </div>
        <Timeline steps={STEPS} className="partnership-journey__timeline" revealOnScroll />
        <p className="journey-note">This is a proposed process and may be refined as you speak with the Laundrysta team.</p>
        <div className="journey-actions">
          <button
            ref={applyButtonRef}
            type="button"
            className="btn btn--gold journey-actions__button"
            onClick={() => setIsInquiryOpen(true)}
          >
            APPLY FOR FRANCHISE PARTNERSHIP
            <ArrowRight size={16} aria-hidden="true" />
          </button>
          <a href="/partner-login" className="btn journey-actions__button journey-actions__portal">
            EXISTING PARTNER? SIGN IN
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      {isInquiryOpen && (
        <PartnerInquiryModal
          email={CONTACT.partnerSupport}
          onClose={() => setIsInquiryOpen(false)}
          triggerRef={applyButtonRef}
        />
      )}
    </section>
  )
}
