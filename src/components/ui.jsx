import { Link } from 'react-router-dom'
import { img, gallery } from '../data/config'
import { useState, useEffect } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export const Logo = () => (
  <Link to="/" className="logo" aria-label="ElnaNails home">
    <svg viewBox="0 0 48 60" width="34" height="43" aria-hidden="true">
      <path d="M24 2C10 2 4 16 4 32s8 26 20 26 20-10 20-26S38 2 24 2Z" fill="none" stroke="#b39356" strokeWidth="1.5"/>
      <path d="M22 19H13v22h9M13 30h7M26 41V19l10 22V19" fill="none" stroke="currentColor" strokeWidth="1.6"/>
    </svg>
    <span>Elna<i>Nails</i></span>
  </Link>
)
export const Btn = ({ to, ghost, children }) => <Link className={ghost ? 'btn ghost' : 'btn'} to={to}>{children}</Link>
export const Photo = ({ id, alt, className = '' }) => <img className={className} src={img(id)} alt={alt} loading="lazy" />

export const ServiceCard = ({ s, full }) => (
  <article className="card">
    <Photo id={s.photo} alt={s.name} className="arch" />
    <h3>{s.name}</h3><p>{s.text}</p>
    <p className="meta">From €{s.price}{full && `, about ${s.mins} min`}</p>
    <Link className="link" to={`/booking?service=${encodeURIComponent(s.name)}`}>Book now</Link>
  </article>
)
export function Gallery({ items = gallery }) {
  const [i, setI] = useState(null)
  const move = d => setI(v => (v + d + items.length) % items.length)
  useEffect(() => {
    if (i === null) return
    const key = e => { if (e.key === 'Escape') setI(null); if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1) }
    addEventListener('keydown', key); return () => removeEventListener('keydown', key)
  }, [i, items])
  return <>
    <div className="masonry">{items.map((g, n) =>
      <button key={g.photo} onClick={() => setI(n)} aria-label={`Open ${g.tag} photo`}><Photo id={g.photo} alt={g.tag} /></button>)}
    </div>
    {i !== null && items[i] && <div className="lightbox" role="dialog" aria-modal="true">
      <button autoFocus className="close" onClick={() => setI(null)} aria-label="Close"><X /></button>
      <button onClick={() => move(-1)} aria-label="Previous"><ChevronLeft /></button>
      <img src={img(items[i].photo, 1400)} alt={items[i].tag} />
      <button onClick={() => move(1)} aria-label="Next"><ChevronRight /></button>
    </div>}
  </>
}
