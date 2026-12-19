import Img from '../components/Img'
import AnimatedWords from '../components/AnimatedWords'
import { IMAGES } from '../data/images'
import './FranchiseEcosystem.css'

const COMPONENTS = [
  { n: 1, title: 'Boutique Collection Studio', image: IMAGES.collection, text: 'A customer-facing collection point where customers can connect with Laundrysta and submit garments for professional care.' },
  { n: 2, title: 'Centralized Cloud Atelier', image: IMAGES.atelier, text: 'A centralized professional garment-care facility responsible for processing, cleaning, inspection and finishing.' },
  { n: 3, title: 'Laundrysta OS & Valet Network', image: IMAGES.network, text: 'A technology-enabled network connecting order management and garment delivery coordination.' },
]

export default function FranchiseEcosystem() {
  return (
    <section id="franchise-options" className="section">
      <div className="container">
        <div className="section-head section-head--center">
          <h2><AnimatedWords>Explore the <span className="gold">Laundrysta Ecosystem</span></AnimatedWords></h2>
          <p>An integrated garment-care business ecosystem connecting customer collection, professional processing and technology-enabled delivery.</p>
        </div>
        <ul className="eco-grid">
          {COMPONENTS.map((c) => (
            <li key={c.n} className="eco-card">
              <div className="eco-card__img">
                <Img image={c.image} />
                <span className="eco-card__num" aria-label={`Component ${c.n}`}>{c.n}</span>
              </div>
              <div className="eco-card__body">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="eco-note">Three Connected Components. One Integrated Garment-Care Ecosystem.</p>
      </div>
    </section>
  )
}
