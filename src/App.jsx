import { useState, useEffect } from 'react'
import { Routes, Route, NavLink, useLocation, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { biz } from './data/config'
import { Logo, Btn } from './components/ui'
import { Home, About, Services, GalleryPage, Contact, Booking } from './pages'

const links = [['/','Home'],['/about','About Us'],['/services','Services'],['/gallery','Gallery'],['/#work','Our Work'],['/contact','Contact']]
const pages = [['/', Home, 'Nail artist studio'],['/about', About, 'About us'],['/services', Services, 'Services and prices'],['/gallery', GalleryPage, 'Nail design gallery'],['/work', GalleryPage, 'Our work'],['/contact', Contact, 'Contact'],['/booking', Booking, 'Book an appointment']]

export default function App() {
  const [open, setOpen] = useState(false), { pathname } = useLocation()
  useEffect(() => {
    setOpen(false); scrollTo(0, 0)
    const t = (pages.find(p => p[0] === pathname) || pages[0])[2]
    document.title = `${t} | ElnaNails`
    document.querySelector('meta[name=description]').content = `${t} at ElnaNails: nail care and design.`
  }, [pathname])
  return <>
    <div className="topbar"><a href={`tel:${biz.phone.replace(/\s/g, '')}`}>{biz.phone}</a><a href={`mailto:${biz.email}`}>{biz.email}</a><a href={biz.instagram}>Instagram</a></div>
    <header className="nav"><Logo />
      <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      <nav className={open ? 'open' : ''}>{links.map(([to, l]) => <NavLink key={l} to={to === '/#work' ? '/work' : to} onClick={() => setOpen(false)}>{l}</NavLink>)}<Btn to="/booking">Book an Appointment</Btn></nav>
    </header>
    <main key={pathname}><Routes>{pages.map(([path, Page]) => <Route key={path} path={path} element={<Page />} />)}<Route path="*" element={<Home />} /></Routes></main>
    <footer>
      <div><Logo /><p>Considered nail care and design.</p></div>
      <div>{links.map(([to, l]) => <Link key={l} to={to === '/#work' ? '/work' : to}>{l}</Link>)}</div>
      <div><p>{biz.phone}<br />{biz.email}<br />{biz.address}</p><a href={biz.instagram}>Instagram</a><a href={biz.facebook}>Facebook</a></div>
      <div>{biz.hours.map(([d, h]) => <p key={d}>{d}<br />{h}</p>)}</div>
      <small>© {new Date().getFullYear()} ElnaNails</small>
    </footer>
  </>
}
