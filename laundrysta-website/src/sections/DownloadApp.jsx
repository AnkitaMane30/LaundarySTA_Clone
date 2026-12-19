import { useEffect, useState } from 'react'
import { CalendarCheck, Route, SlidersHorizontal, ClipboardList, Pause, Play } from 'lucide-react'
import AnimatedWords from '../components/AnimatedWords'
import Img from '../components/Img'
import { IMAGES } from '../data/images'
import { CONFIG } from '../config'
import './DownloadApp.css'

const APP_SCREEN_INTERVAL = 3500

const FEATURES = [
  { Icon: CalendarCheck, title: 'Schedule Pickup', text: 'Choose a convenient doorstep collection time.' },
  { Icon: Route, title: 'Track Your Order', text: 'Follow your garments from pickup to return.' },
  { Icon: SlidersHorizontal, title: 'Choose Your Care', text: 'Select available garment-care services.' },
  { Icon: ClipboardList, title: 'Manage Everything', text: 'View orders, garment details and service updates.' },
]

// Badge is a real link only when an official, verified URL is set in src/config.js.
function AppleLogo({ className, size, ...props }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" focusable="false" {...props}>
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  )
}

function GooglePlayLogo({ className, size, ...props }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" focusable="false" {...props}>
      <path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" />
    </svg>
  )
}

function StoreBadge({ href, store, label, platform, topLine }) {
  const Icon = platform === 'apple' ? AppleLogo : GooglePlayLogo
  const inner = (
    <>
      <Icon className="store-badge__icon" size={24} aria-hidden="true" />
      <span className="store-badge__copy">
        <small>{href ? topLine : 'Coming soon on'}</small>
        <strong>{label}</strong>
      </span>
    </>
  )
  return href ? (
    <a className="store-badge" href={href} target="_blank" rel="noopener noreferrer" aria-label={`Download Laundrysta on ${store}`}>{inner}</a>
  ) : (
    <span className="store-badge store-badge--off" aria-label={`${store} link coming soon`}>{inner}</span>
  )
}

export default function DownloadApp() {
  const { GOOGLE_PLAY, APPLE } = CONFIG.APP_STORE_URLS
  const [activeScreenIndex, setActiveScreenIndex] = useState(0)
  const [isAutoRotating, setIsAutoRotating] = useState(true)
  const activeScreen = IMAGES.appScreens[activeScreenIndex]

  useEffect(() => {
    if (!isAutoRotating) return undefined

    const intervalId = window.setInterval(() => {
      setActiveScreenIndex((currentIndex) => (currentIndex + 1) % IMAGES.appScreens.length)
    }, APP_SCREEN_INTERVAL)

    return () => window.clearInterval(intervalId)
  }, [isAutoRotating])

  return (
    <section id="download-app" className="section section--navy app">
      <div className="container app__grid">
        <div className="app__phone" aria-hidden="false">
          <div className="phone">
            <span className="phone__notch" />
            <div className="phone__screen"><Img key={activeScreen.src} image={activeScreen} eager /></div>
          </div>
          <div className="phone__controls">
            <button
              className="phone__toggle"
              type="button"
              aria-label={isAutoRotating ? 'Pause app screen preview' : 'Play app screen preview'}
              aria-pressed={!isAutoRotating}
              onClick={() => setIsAutoRotating((rotating) => !rotating)}
            >
              {isAutoRotating ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            </button>
            <div className="phone__indicators" role="group" aria-label="Choose an app screen">
              {IMAGES.appScreens.map((screen, index) => (
                <button
                  key={screen.src}
                  className={`phone__indicator${index === activeScreenIndex ? ' phone__indicator--active' : ''}`}
                  type="button"
                  aria-label={`Show ${screen.label} screen`}
                  aria-current={index === activeScreenIndex ? 'true' : undefined}
                  onClick={() => setActiveScreenIndex(index)}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="app__text">
          <h2><AnimatedWords>Your Garment Care, <span className="gold">in Your Pocket.</span></AnimatedWords></h2>
          <p className="app__lead">Schedule pickups, choose your garment care, track every order and manage your laundry from the Laundrysta app.</p>
          <ul className="app__features">
            {FEATURES.map(({ Icon, title, text }) => (
              <li key={title}>
                <span className="app__feature-icon"><Icon size={22} aria-hidden="true" /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ul>
          <div className="app__stores">
            <StoreBadge href={GOOGLE_PLAY} store="Google Play" label="Google Play" platform="google" topLine="DOWNLOAD FROM THE" />
            <StoreBadge href={APPLE} store="the App Store" label="App Store" platform="apple" topLine="DOWNLOAD FROM THE" />
          </div>
        </div>
      </div>
    </section>
  )
}
