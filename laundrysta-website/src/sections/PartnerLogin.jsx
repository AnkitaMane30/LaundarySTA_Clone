import { useState } from 'react'
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'
import Logo from '../components/Logo'
import { CONFIG } from '../config'
import './PartnerLogin.css'

export default function PartnerLogin() {
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [message, setMessage] = useState('')

  const onSubmit = (event) => {
    event.preventDefault()
    setMessage(`Partner sign-in is not connected yet. Please contact ${CONFIG.CONTACT.partnerSupport} for access.`)
  }

  return (
    <main className="partner-login">
      <a className="partner-login__back" href="/" aria-label="Back to landing page">
        <ArrowLeft size={17} aria-hidden="true" />
        Back to Landing Page
      </a>
      <div className="partner-login__content">
        <div className="partner-login__brand">
          <span className="partner-login__logo"><Logo /></span>
          <h1>Welcome to Laundrysta</h1>
          <p>Enter your partner credentials to continue</p>
        </div>
        <form className="partner-login__form" onSubmit={onSubmit}>
          <div className="partner-login__field">
            <label htmlFor="partner-identity">Email or Partner ID</label>
            <div className="partner-login__input-wrap">
              <Mail size={18} aria-hidden="true" />
              <input id="partner-identity" name="identity" type="text" autoComplete="username" placeholder="Enter your email or partner ID" required />
            </div>
          </div>
          <div className="partner-login__field">
            <label htmlFor="partner-password">Password</label>
            <div className="partner-login__input-wrap">
              <LockKeyhole size={18} aria-hidden="true" />
              <input
                id="partner-password"
                name="password"
                type={passwordVisible ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter your password"
                required
              />
              <button
                className="partner-login__visibility"
                type="button"
                aria-label={passwordVisible ? 'Hide password' : 'Show password'}
                aria-pressed={passwordVisible}
                onClick={() => setPasswordVisible((visible) => !visible)}
              >
                {passwordVisible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
              </button>
            </div>
          </div>
          <button className="partner-login__submit" type="submit">
            Sign In <ArrowRight size={18} aria-hidden="true" />
          </button>
          <p className="partner-login__message" role="status" aria-live="polite">{message}</p>
        </form>
      </div>
    </main>
  )
}
