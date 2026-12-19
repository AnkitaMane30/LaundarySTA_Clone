import { Check } from 'lucide-react'
import AnimatedWords from '../components/AnimatedWords'
import Img from '../components/Img'
import { IMAGES } from '../data/images'
import './About.css'

const THEMES = [
  ['Premium garment care', 'Every piece is treated as an individual garment.'],
  ['Fabric preservation', 'Care that respects the fabric, finish and fit.'],
  ['Eco-conscious care', 'A considered approach to garment care.'],
  ['Artisan steam pressing', 'Hand-finished steam pressing for a crisp result.'],
  ['Multi-stage inspection', 'Garments are inspected at several stages.'],
  ['Protective wardrobe covers', 'Returned enclosed in protective covers.'],
]

export default function About() {
  return (
    <section id="about" className="section section--off about">
      <div className="container about__grid">
        <div className="about__media">
          <Img image={IMAGES.about} />
        </div>
        <div className="about__text">
          <span className="eyebrow">About Laundrysta</span>
          <h2><AnimatedWords>Preserving Every Fabric, <span className="gold">Every Detail.</span></AnimatedWords></h2>
          <p>
            Laundrysta is a premium garment-care brand built around a simple belief: clothes deserve more than a routine
            wash. Careful inspection, thoughtful treatment and skilled finishing come together so garments come back
            looking and feeling their best.
          </p>
          <ul className="about__list">
            {THEMES.map(([title, text]) => (
              <li key={title}>
                <span className="about__check"><Check size={16} aria-hidden="true" /></span>
                <div><strong>{title}</strong><span>{text}</span></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
