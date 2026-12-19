import { Shirt, Wind, WashingMachine, Sparkles, Footprints, BedDouble } from 'lucide-react'
import AnimatedWords from '../components/AnimatedWords'
import Img from '../components/Img'
import { IMAGES } from '../data/images'
import './Services.css'

// The six services as listed on the official Laundrysta website. Do not add others.
const SERVICES = [
  { Icon: Shirt, image: IMAGES.serviceDryCleaning, title: 'Dry Cleaning & Couture Care', text: 'Specialized care for designer suits, silk garments and delicate couture wear.' },
  { Icon: Wind, image: IMAGES.serviceSteamPressing, title: 'Steam Ironing & Pressing', text: 'Professional steam pressing for shirts, trousers, formal wear and business garments.' },
  { Icon: WashingMachine, image: IMAGES.serviceWashFold, title: 'Everyday Wash & Fold', text: 'Everyday garment washing, drying and neatly folded clothing.' },
  { Icon: Sparkles, image: IMAGES.serviceWashPress, title: 'Wash & Precision Press', text: 'Garment washing combined with individual steam pressing and finishing.' },
  { Icon: Footprints, image: IMAGES.serviceShoeCare, title: 'Shoe & Sneaker Restoration', text: 'Deep cleaning, stain treatment and material care for shoes and sneakers.' },
  { Icon: BedDouble, image: IMAGES.serviceHomeCare, title: 'Home & Drapery Care', text: 'Specialized cleaning for curtains, duvets, bedspreads and decorative cushions.' },
]

export default function Services() {
  return (
    <section id="services" className="section section--off">
      <div className="container">
        <div className="section-head section-head--center">
          <h2><AnimatedWords>Complete Garment Care.<br /><span className="gold">One Trusted Destination.</span></AnimatedWords></h2>
          <p>From everyday laundry to specialized garment and footwear care, explore the services offered by Laundrysta.</p>
        </div>
        <ul className="services-grid">
          {SERVICES.map(({ Icon, image, title, text }) => (
            <li key={title} className="service-card">
              <div className="service-card__img">
                <Img image={image} />
                <span className="service-card__icon"><Icon size={22} aria-hidden="true" /></span>
              </div>
              <div className="service-card__body">
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
