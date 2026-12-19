import { Smartphone, Truck, Sparkles, PackageCheck, Download } from 'lucide-react'
import AnimatedWords from '../components/AnimatedWords'
import Timeline from '../components/Timeline'
import { handleAnchor } from '../utils'

// Customer-facing journey (not the franchise operating model).
const STEPS = [
  { Icon: Smartphone, title: 'Schedule via App', text: 'Select your preferred doorstep pickup slot and garment services in seconds.' },
  { Icon: Truck, title: 'Doorstep Valet Pickup', text: 'Our uniformed valet collects your garments and digitally logs every piece.' },
  { Icon: Sparkles, title: 'Cloud Atelier Care', text: 'Garments undergo fabric inspection, stain treatment, specialized care and steam finishing.' },
  { Icon: PackageCheck, title: 'Hanger-Ready Return', text: 'Garments are delivered fresh, finished and enclosed in protective wardrobe covers.' },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section section--off how-it-works">
      <div className="container">
        <div className="section-head section-head--center">
          <h2><AnimatedWords>Four Steps from <span className="gold">Doorstep to Wardrobe</span></AnimatedWords></h2>
          <p>Effortless scheduling, cloud atelier care, and hanger-ready delivery while you stay updated at every stage.</p>
        </div>
        <Timeline steps={STEPS} stepLabels revealOnScroll />
        <a
          href="#download-app"
          className="btn btn--gold how-it-works__cta"
          onClick={(event) => handleAnchor(event, 'download-app')}
        >
          Download App <Download size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
