import { useState } from 'react';
import { Send } from 'lucide-react';
import { submitEnquiry } from '../services/enquiry';
import { Head } from './Common';
const OPTS = ['Interested in the complete Laundrysta ecosystem.', 'Would like to understand the business model.', 'Need guidance from the Laundrysta team.'];
const init = { name: '', mobile: '', email: '', city: '', interest: '', message: '' };
const validate = v => {
  const e = {};
  if (!v.name.trim()) e.name = 'Please enter your full name.';
  if (!/^(?:\+91|91|0)?[6-9]\d{9}$/.test(v.mobile.replace(/[\s-]/g, ''))) e.mobile = 'Enter a valid 10-digit Indian mobile number.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = 'Enter a valid email address.';
  if (!v.city.trim()) e.city = 'Please enter your preferred city or location.';
  return e;
};
export default function EnquiryForm() {
  const [v, setV] = useState(init), [err, setErr] = useState({}), [st, setSt] = useState('idle');
  const set = k => e => setV({ ...v, [k]: e.target.value });
  const F = ({ k, label, req, ...p }) => (
    <label className="fld">{label}{req && ' *'}
      <input value={v[k]} onChange={set(k)} aria-invalid={!!err[k]} aria-describedby={err[k] ? `e-${k}` : undefined} {...p} />
      {err[k] && <span className="err" id={`e-${k}`}>{err[k]}</span>}</label>);
  async function onSubmit(e) {
    e.preventDefault();
    const x = validate(v); setErr(x); if (Object.keys(x).length) return;
    setSt('loading');
    try { await submitEnquiry(v); setSt('success'); setV(init); }
    catch (er) { setSt(er.code === 'NOT_CONFIGURED' ? 'unconfigured' : 'error'); }
  }
  return (
    <section id="franchise-enquiry" className="sec dark"><div className="container narrow">
      <Head light title="Become a Laundrysta Franchise Partner" sub="Interested in starting your own garment-care business? Share your details and our team can connect with you." />
      <form className="form" onSubmit={onSubmit} noValidate>
        <F k="name" label="Full Name" req autoComplete="name" />
        <F k="mobile" label="Mobile Number" req type="tel" autoComplete="tel" inputMode="tel" />
        <F k="email" label="Email Address" req type="email" autoComplete="email" />
        <F k="city" label="Preferred City / Location" req />
        <label className="fld full">Business Interest (optional)
          <select value={v.interest} onChange={set('interest')}><option value="">Select an option</option>{OPTS.map(o => <option key={o}>{o}</option>)}</select></label>
        <label className="fld full">Additional Message<textarea rows="4" value={v.message} onChange={set('message')} /></label>
        <button className="btn gold full" disabled={st === 'loading'}>{st === 'loading' ? 'Submitting…' : <>Submit Enquiry <Send size={18} /></>}</button>
        <div className="full" role="status" aria-live="polite">
          {st === 'success' && <p className="msg ok">Thank you. Your enquiry has been submitted.</p>}
          {st === 'unconfigured' && <p className="msg bad">Online submission is not connected yet, so your details have NOT been sent. Please contact the team directly using the details in the footer.</p>}
          {st === 'error' && <p className="msg bad">Something went wrong and your enquiry was not sent. Please try again.</p>}</div>
      </form></div></section>);
}
