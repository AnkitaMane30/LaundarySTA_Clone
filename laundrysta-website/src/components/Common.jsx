import { useState } from 'react';
export function Img({ src, alt, className = '' }) {
  const [bad, setBad] = useState(false);
  if (bad) return <div className={`ph ${className}`} role="img" aria-label={`Placeholder: ${alt}`}>Image placeholder<br /><small>{src}</small></div>;
  return <img className={className} src={src} alt={alt} loading="lazy" onError={() => setBad(true)} />;
}
export const Head = ({ eyebrow, title, sub, light }) => (
  <div className={`head ${light ? 'light' : ''}`}>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2>{sub && <p>{sub}</p>}</div>);
export function Timeline({ items }) {
  return <ol className="timeline">{items.map(([t, d, Icon], i) => (
    <li key={t}><span className="tl-num">{String(i + 1).padStart(2, '0')}</span><span className="tl-icon"><Icon size={26} /></span><h3>{t}</h3><p>{d}</p></li>))}</ol>;
}
