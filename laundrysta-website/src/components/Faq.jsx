import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQ } from '../data';
import { Head } from './Common';
export default function Faq() {
  const [o, setO] = useState(0);
  return (
    <section id="faq" className="sec alt"><div className="container narrow">
      <Head title="Frequently Asked Questions" />
      {FAQ.map(([q, a], i) => (
        <div key={q} className={`acc ${o === i ? 'open' : ''}`}>
          <h3><button aria-expanded={o === i} aria-controls={`a${i}`} id={`q${i}`} onClick={() => setO(o === i ? -1 : i)}>{q}{o === i ? <Minus size={20} /> : <Plus size={20} />}</button></h3>
          <div className="acc-p" id={`a${i}`} role="region" aria-labelledby={`q${i}`}><div><p>{a}</p></div></div></div>))}
    </div></section>);
}
