import { useState } from 'react'
import { Loader2, CheckCircle2, AlertCircle, Info } from 'lucide-react'
import AnimatedWords from '../components/AnimatedWords'
import { CONFIG } from '../config'
import './EnquiryForm.css'

const INITIAL = { name: '', mobile: '', email: '', city: '', interest: '', message: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const IN_MOBILE_RE = /^(?:\+91|91|0)?[6-9]\d{9}$/

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Enter your full name.'
  else if (v.name.trim().length < 2) e.name = 'Name must be at least 2 characters.'
  const mobile = v.mobile.replace(/[\s-]/g, '')
  if (!mobile) e.mobile = 'Enter your mobile number.'
  else if (!IN_MOBILE_RE.test(mobile)) e.mobile = 'Enter a valid 10-digit Indian mobile number starting with 6-9.'
  if (!v.email.trim()) e.email = 'Enter your email address.'
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address, e.g. name@example.com.'
  if (!v.city.trim()) e.city = 'Enter your preferred city or location.'
  if (v.message.length > 500) e.message = 'Message must be 500 characters or fewer.'
  return e
}

/**
 * ─── BACKEND INTEGRATION POINT ───
 * Set CONFIG.ENQUIRY_ENDPOINT in src/config.js (or replace this function with a CRM/SDK call).
 * Returns 'sent' only after a successful response; 'not-configured' when no destination exists.
 */
async function submitEnquiry(payload) {
  if (!CONFIG.ENQUIRY_ENDPOINT) return 'not-configured'
  const res = await fetch(CONFIG.ENQUIRY_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
  if (!res.ok) throw new Error(`Request failed (${res.status})`)
  return 'sent'
}

export default function EnquiryForm() {
  const [values, setValues] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | sent | not-configured | error

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      document.getElementById(`field-${Object.keys(found)[0]}`)?.focus()
      return
    }
    setStatus('loading')
    try {
      const result = await submitEnquiry({ ...values, name: values.name.trim(), email: values.email.trim(), mobile: values.mobile.replace(/[\s-]/g, '') })
      setStatus(result)
      if (result === 'sent') setValues(INITIAL)
    } catch {
      setStatus('error')
    }
  }

  const field = (name, label, props = {}) => (
    <div className={`field ${errors[name] ? 'has-error' : ''}`}>
      <label htmlFor={`field-${name}`}>{label}{props.required && <span aria-hidden="true"> *</span>}</label>
      <input id={`field-${name}`} name={name} value={values[name]} onChange={onChange} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `err-${name}` : undefined} {...props} />
      {errors[name] && <span id={`err-${name}`} className="field__error">{errors[name]}</span>}
    </div>
  )

  return (
    <section id="franchise-enquiry" className="section section--navy enquiry">
      <div className="container enquiry__grid">
        <div className="enquiry__intro">
          <h2>
            <AnimatedWords>
              <>Become a <span className="enquiry__title-accent">Laundrysta</span> Franchise Partner</>
            </AnimatedWords>
          </h2>
          <p>Interested in starting your own garment-care business? Share your details and our team can connect with you.</p>
        </div>
        <form className="enquiry__form" onSubmit={onSubmit} noValidate>
          <div className="enquiry__row">
            {field('name', 'Full Name', { type: 'text', autoComplete: 'name', required: true })}
            {field('mobile', 'Mobile Number', { type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: '98765 43210', required: true })}
          </div>
          <div className="enquiry__row">
            {field('email', 'Email Address', { type: 'email', autoComplete: 'email', required: true })}
            {field('city', 'Preferred City / Location', { type: 'text', autoComplete: 'address-level2', required: true })}
          </div>
          <div className="field">
            <label htmlFor="field-interest">Business Interest (optional)</label>
            <select id="field-interest" name="interest" value={values.interest} onChange={onChange}>
              <option value="">Select an option</option>
              <option>Interested in the complete Laundrysta ecosystem</option>
              <option>Would like to understand the business model</option>
              <option>Need guidance from the Laundrysta team</option>
            </select>
          </div>
          <div className={`field ${errors.message ? 'has-error' : ''}`}>
            <label htmlFor="field-message">Additional Message</label>
            <textarea id="field-message" name="message" rows="4" value={values.message} onChange={onChange} aria-invalid={!!errors.message} />
            {errors.message && <span className="field__error">{errors.message}</span>}
          </div>
          <button type="submit" className="btn btn--gold" disabled={status === 'loading'}>
            {status === 'loading' ? (<><Loader2 size={18} className="spin" /> Sending…</>) : 'Submit Enquiry'}
          </button>
          <div className="enquiry__status" role="status" aria-live="polite">
            {status === 'sent' && <p className="msg msg--ok"><CheckCircle2 size={20} /> Thank you. Your enquiry has been submitted and the Laundrysta team can now follow up.</p>}
            {status === 'not-configured' && <p className="msg msg--info"><Info size={20} /> Your details look good, but they were not sent: enquiry submission is not connected yet. Please contact {CONFIG.CONTACT.partnerSupport} directly.</p>}
            {status === 'error' && <p className="msg msg--err"><AlertCircle size={20} /> We could not send your enquiry. Check your connection and try again.</p>}
          </div>
        </form>
      </div>
    </section>
  )
}
