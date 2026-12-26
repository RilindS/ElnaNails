import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Form from '../components/Form'
import { Btn, Gallery, Photo, ServiceCard } from '../components/ui'
import { biz, gallery, img, photos, reviews, services } from '../data/config'

const Head = ({ title, text }) => <header className="pagehead"><h1>{title}</h1><p>{text}</p></header>
const Split = ({ photo, title, children, flip }) => <section className={flip ? 'split flip' : 'split'}><Photo id={photo} alt={title} className="arch" /><div><h2>{title}</h2>{children}</div></section>
const CTA = () => <section className="cta"><h2>Your next set starts here</h2><p>Choose a service and a time that suits you.</p><Btn to="/booking">Book an appointment</Btn></section>

export function Home() {
  return <>
    <section className="hero">
      <div><h1>Beauty at your fingertips</h1><p>Nail care and hand-painted design, shaped around you.</p>
        <Btn to="/booking">Book an appointment</Btn> <Btn ghost to="/gallery">Explore our work</Btn></div>
      <img className="arch" src={img(photos[0], 1200)} alt="Close-up of manicured nails" />
    </section>
    <Split photo={photos[1]} title="Meet your nail artist"><p>ElnaNails is built on unhurried appointments: healthy nails first, then a design that feels like you.</p><Btn ghost to="/about">Discover more</Btn></Split>
    <section><h2>Our services</h2><div className="grid">{services.map(s => <ServiceCard key={s.name} s={s} />)}</div></section>
    <section><h2>Featured designs</h2><Gallery items={gallery.slice(0, 6)} /><p className="center"><Btn ghost to="/gallery">View full gallery</Btn></p></section>
    <section className="why"><h2>Why choose ElnaNails</h2><ul>{['Professional techniques','Premium products','Careful hygiene','Personal designs','Attention to detail','Your satisfaction'].map(x => <li key={x}>{x}</li>)}</ul></section>
    <section><h2>Kind words</h2><p className="center">Sample reviews. Replace with real client feedback.</p><div className="grid">{reviews.map(([n, t]) => <blockquote key={n}><span aria-label="5 stars">★★★★★</span><p>{t}</p><cite>{n}</cite></blockquote>)}</div></section>
    <section className="center"><h2>On Instagram</h2><div className="insta">{photos.slice(2, 8).map(p => <Photo key={p} id={p} alt="Nail inspiration" />)}</div><a className="btn ghost" href={biz.instagram} target="_blank" rel="noreferrer">Follow on Instagram</a></section>
    <CTA />
  </>
}
export const About = () => <>
  <Head title="About ElnaNails" text="A small studio with a patient, detailed way of working." />
  <img className="banner" src={img(photos[6], 1600)} alt="Studio interior" />
  <Split photo={photos[2]} title="The story"><p>ElnaNails began with a simple idea: a manicure should feel considered, never rushed. Add your own story here.</p></Split>
  <Split flip photo={photos[1]} title="The artist"><p>Introduce yourself here, with your real training and years of experience. Each visit starts with a conversation about your nails, routine and taste.</p></Split>
  <Split photo={photos[5]} title="Care and atmosphere"><p>Clean tools for every client, gentle preparation and a quiet space where you can relax.</p></Split>
  <CTA />
</>
export const Services = () => <>
  <Head title="Services" text="Prices and durations are samples and may vary with length and design." />
  {[...new Set(services.map(s => s.category))].map(c => <section key={c}><h2>{c}</h2><div className="grid">{services.filter(s => s.category === c).map(s => <ServiceCard full key={s.name} s={s} />)}</div></section>)}
</>
export function GalleryPage() {
  const all = 'All Designs', [f, setF] = useState(all)
  return <><Head title="Gallery" text="Select a photo to see it up close." /><section>
    <div className="filters">{[all,'French Nails','Nude Nails','Gel Nails','Nail Art','Elegant Designs'].map(x => <button key={x} aria-pressed={x === f} onClick={() => setF(x)}>{x}</button>)}</div>
    <Gallery key={f} items={f === all ? gallery : gallery.filter(g => g.tag === f)} />
  </section></>
}
export const Contact = () => <><Head title="Contact" text="Questions about a design or a service? Write to us." />
  <section className="split top"><div>
    <p><a href={`tel:${biz.phone.replace(/\s/g, '')}`}>{biz.phone}</a><br /><a href={`mailto:${biz.email}`}>{biz.email}</a><br />{biz.address}</p>
    <p><a href={biz.instagram}>Instagram</a> and <a href={biz.facebook}>Facebook</a></p>
    {biz.hours.map(([d, h]) => <p key={d}>{d}: {h}</p>)}
    <iframe title="Map" loading="lazy" src={`https://maps.google.com/maps?q=${encodeURIComponent(biz.address)}&output=embed`} />
  </div>
  <Form button="Send message" subject="Contact message" done="Thank you. We will reply as soon as we can." fields={[['name','Full name','text'],['email','Email','email'],['phone','Phone number','tel'],['subject','Subject','text'],['message','Message','area']]} />
</section></>
export function Booking() {
  const [q] = useSearchParams()
  return <><Head title="Request an appointment" text="Tell us what you would like and when." /><section className="narrow">
    <Form key={q.get('service')} initial={{ service: q.get('service') || '' }} button="Submit booking request" subject="Booking request" done="Your request has been sent. Your time is not booked until the studio confirms it."
      fields={[['name','Your name','text'],['phone','Phone number','tel'],['email','Email','email'],['service','Service','select',false,services.map(s => s.name)],['date','Preferred date','date'],['time','Preferred time','time'],['notes','Notes','area',true]]} />
  </section></>
}