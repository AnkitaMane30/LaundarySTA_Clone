import { ArrowRight, Check } from 'lucide-react';
import { IMG } from '../config';
import { SERVICES, ABOUT_POINTS, ECO, HOW, WHY, JOURNEY } from '../data';
import { Img, Head, Timeline } from './Common';

export const Opportunity = () => (
  <section className="sec"><div className="container split">
    <div><span className="eyebrow dark">THE OPPORTUNITY</span><h2>Step Into the Growing Garment-Care Business</h2>
      <p>Laundrysta connects customer interaction, professional garment processing and technology-enabled operations into one integrated business.</p>
      <p>Partners can become part of a network built around garment care, from the first customer touchpoint to the final hanger-ready delivery.</p>
      <a className="btn navy" href="#franchise-options">Explore the Ecosystem <ArrowRight size={18} /></a></div>
    <Img src={IMG.laundry} alt="Commercial laundry facility" className="photo" /></div></section>);

export const Services = () => (
  <section id="services" className="sec alt"><div className="container">
    <Head title="Complete Garment Care. One Trusted Destination." sub="From everyday laundry to specialized garment and footwear care, explore the services offered by Laundrysta." />
    <div className="grid g3">{SERVICES.map(([t, d, Icon], i) => (
      <article className="card" key={t}><Img src={IMG.services[i]} alt={t} className="card-img" />
        <div className="card-b"><span className="ico"><Icon size={22} /></span><h3>{t}</h3><p>{d}</p></div></article>))}</div></div></section>);

export const About = () => (
  <section id="about" className="sec about"><div className="container split rev">
    <Img src={IMG.about} alt="Garment care at Laundrysta" className="photo" />
    <div><span className="eyebrow">ABOUT LAUNDRYSTA</span><h2>Preserving Every Fabric, Every Detail.</h2>
      <p>Laundrysta approaches garment care as a craft, with attention to the fabric, the finish and the way clothes come back to you.</p>
      <ul className="checks">{ABOUT_POINTS.map(p => <li key={p}><Check size={18} />{p}</li>)}</ul></div></div></section>);

export const Ecosystem = () => (
  <section id="franchise-options" className="sec"><div className="container">
    <Head title="Explore the Laundrysta Ecosystem" sub="An integrated garment-care business ecosystem connecting customer collection, professional processing and technology-enabled delivery." />
    <div className="grid g3">{ECO.map(([t, d, k], i) => (
      <article className="card" key={t}><Img src={IMG[k]} alt={t} className="card-img" />
        <div className="card-b"><span className="badge">{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></div></article>))}</div>
    <p className="tagline">Three Connected Components. One Integrated Garment-Care Ecosystem.</p></div></section>);

export const HowItWorks = () => (
  <section id="how-it-works" className="sec alt"><div className="container">
    <Head eyebrow="HOW IT WORKS" title="Four Steps from Doorstep to Wardrobe" sub="Effortless scheduling, cloud atelier care, and hanger-ready delivery while you stay updated at every stage." />
    <Timeline items={HOW} /></div></section>);

export const Why = () => (
  <section id="why-laundrysta" className="why"><div className="why-l"><div>
    <span className="eyebrow">WHY LAUNDRYSTA</span><h2>Why Partner with Laundrysta?</h2>
    <p>Be part of an integrated garment-care ecosystem that brings together professional processing, smart technology and a connected service network.</p></div></div>
    <div className="why-r">{WHY.map(([t, d, Icon]) => <div className="feat" key={t}><span className="ico"><Icon size={24} /></span><h3>{t}</h3><p>{d}</p></div>)}</div></section>);

export const Journey = () => (
  <section className="sec"><div className="container">
    <Head title="Your Journey to Becoming a Franchise Partner" sub="Start your journey with Laundrysta through a simple and guided partnership process." />
    <Timeline items={JOURNEY} /><p className="note">Proposed process. The team will confirm the exact steps with you.</p></div></section>);
