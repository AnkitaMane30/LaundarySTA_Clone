import { Smartphone } from 'lucide-react';
import { LINKS } from '../config';
import { APP } from '../data';
import { Head } from './Common';
const Store = ({ href, label }) => href
  ? <a className="btn gold" href={href} target="_blank" rel="noopener noreferrer">{label}</a>
  : <button className="btn ghost" disabled title="Official link not yet confirmed">{label} · Coming soon</button>;
export default function DownloadApp() {
  return (
    <section id="download-app" className="sec dark"><div className="container split">
      <div><Head light title="Your Garment Care, in Your Pocket." sub="Schedule pickups, choose your garment care, track every order and manage your laundry from the Laundrysta app." />
        <ul className="appf">{APP.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
        <div className="btns"><Store href={LINKS.playStore} label="Google Play" /><Store href={LINKS.appStore} label="App Store" /></div></div>
      <div className="phone" role="img" aria-label="Placeholder smartphone mockup"><div className="screen"><Smartphone size={44} /><b>App screenshot placeholder</b><small>Not an actual app screen</small></div></div>
    </div></section>);
}
